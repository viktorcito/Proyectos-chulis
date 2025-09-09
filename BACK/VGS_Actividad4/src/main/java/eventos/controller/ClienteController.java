package eventos.controller;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import org.springframework.security.core.Authentication;

import eventos.dao.EventoDao;
import eventos.dao.ReservaDao;
import eventos.dao.UsuarioDao;
import eventos.entidades.Evento;
import eventos.entidades.Reserva;
import eventos.entidades.Usuario;

@Controller
@RequestMapping("/clientes")
public class ClienteController {

	@Autowired
    private EventoDao eventoDao;
    @Autowired
    private ReservaDao reservaDao;
    @Autowired
    private UsuarioDao usuarioDao;

    
    @GetMapping("/activos")
    public String verActivos(Model model){
        model.addAttribute("eventos", eventoDao.buscarPorestado("ACEPTADO"));
        return "clientes/listaEventos"; 
    }

    
    @GetMapping("/destacados")
    public String verDestacados(Model model){
        model.addAttribute("eventos", eventoDao.buscarPorAceptadoYDestacado());
        return "clientes/listaEventos";
    }

   
    @GetMapping("/terminados")
    public String verTerminados(Model model){
        model.addAttribute("eventos", eventoDao.buscarPorestado("TERMINADO"));
        return "clientes/listaEventos";
    }

    
    @GetMapping("/cancelados")
    public String verCancelados(Model model){
        model.addAttribute("eventos", eventoDao.buscarPorestado("CANCELADO"));
        return "clientes/listaEventos";
    }

    
    @GetMapping("/detalle/{id}")
    public String detalleEvento(@PathVariable("id") int idEvento, Model model) {
        Evento ev = eventoDao.buscarUno(idEvento);
        if(ev==null){
            
            return "redirect:/clientes/activos";
        }
        model.addAttribute("evento", ev);
        
        return "clientes/detalleEvento";
    }

   
    @PostMapping("/reservar/{idEvento}")
    public String reservarEvento(@PathVariable int idEvento,@RequestParam("cantidad") int cantidad,Authentication aut,RedirectAttributes ratt) {      
                                 
                                 
                                 
        
        String username = aut.getName();
        Usuario usuario = usuarioDao.buscarPorUsername(username);
        if(usuario == null){
            ratt.addFlashAttribute("mensaje", "No se encontró el usuario");
            return "redirect:/clientes/activos";
        }
        
        List<Reserva> misReservas = reservaDao.buscarReservasPorUsuario(username);
        for(Reserva r: misReservas){
            if(r.getEvento().getIdEvento() == idEvento) {
                ratt.addFlashAttribute("mensaje", "Ya tienes una reserva para este evento");
                return "redirect:/clientes/detalle/"+idEvento;
            }
        }
        
        if(cantidad <1 || cantidad>10){
            ratt.addFlashAttribute("mensaje", "La cantidad debe estar entre 1 y 10");
            return "redirect:/clientes/detalle/"+idEvento;
        }
        
        Evento ev = eventoDao.buscarUno(idEvento);
        if(ev == null){
            ratt.addFlashAttribute("mensaje", "Evento inexistente");
            return "redirect:/clientes/activos";
        }
        int aforoMax = ev.getAforoMaximo();
        
        
        int sumaReservasActual = 0;
        List<Reserva> todas = reservaDao.listAll();
        for(Reserva r: todas){
            if(r.getEvento().getIdEvento() == ev.getIdEvento()) {
                sumaReservasActual += r.getCantidad();
            }
        }
        if(sumaReservasActual + cantidad > aforoMax) {
            ratt.addFlashAttribute("mensaje", "No hay plazas suficientes para esa cantidad");
            return "redirect:/clientes/detalle/"+idEvento;
        }
        
        
        Reserva nueva = new Reserva();
        nueva.setCantidad(cantidad);
        nueva.setEvento(ev);
        nueva.setUsuario(usuario);
        nueva.setPrecioVenta(ev.getPrecio()); 
        reservaDao.guardarReserva(nueva);

        ratt.addFlashAttribute("mensaje", "Reserva realizada con éxito!");
        return "redirect:/clientes/misReservas";
    }

    
    @GetMapping("/misReservas")
    public String verMisReservas(Authentication aut, Model model) {
        String username = aut.getName();
        List<Reserva> reservas = reservaDao.buscarReservasPorUsuario(username);
        
       
        Date hoy = new Date();
        reservas.removeIf(r -> r.getEvento().getFechaInicio() == null || !r.getEvento().getFechaInicio().after(hoy));
                    
        
        model.addAttribute("reservas", reservas);
        return "clientes/misReservas";
    }

    
    @GetMapping("/cancelar/{idReserva}")
    public String cancelarReserva(@PathVariable("idReserva") int idReserva,RedirectAttributes ratt) {
                                  
        reservaDao.eliminarReserva(idReserva);
        ratt.addFlashAttribute("mensaje", "Reserva eliminada");
        return "redirect:/clientes/misReservas";
    }

    
    @GetMapping("/modificar/{idReserva}")
    public String formModificar(@PathVariable("idReserva") int idReserva,Model model) {
                                
        Reserva reserva = reservaDao.buscarReservaPorId(idReserva);
        model.addAttribute("reserva", reserva);
        return "clientes/formReserva";
    }

    
    @PostMapping("/modificar/{idReserva}")
    public String actualizarReserva(@PathVariable("idReserva") int idReserva,@RequestParam("cantidad") int cantidad,RedirectAttributes ratt) {
                                    
                                    
        Reserva reserva = reservaDao.buscarReservaPorId(idReserva);
        if(reserva == null){
            ratt.addFlashAttribute("mensaje", "Reserva no encontrada");
            return "redirect:/clientes/misReservas";
        }
        if(cantidad<1 || cantidad>10){
            ratt.addFlashAttribute("mensaje", "Cantidad no válida (1..10)");
            return "redirect:/clientes/modificar/"+idReserva;
        }
        
        
        Evento ev = reserva.getEvento();
        int aforo = ev.getAforoMaximo();
        
        
        int total = 0;
        List<Reserva> all = reservaDao.listAll();
        for(Reserva r : all) {
            if(r.getEvento().getIdEvento() == ev.getIdEvento() 
               && r.getIdReserva() != idReserva) {
                total += r.getCantidad();
            }
        }
        if(total + cantidad > aforo) {
            ratt.addFlashAttribute("mensaje", "No se puede modificar; superas el aforo");
            return "redirect:/clientes/modificar/"+idReserva;
        }
        
        reserva.setCantidad(cantidad);
        reservaDao.guardarReserva(reserva);
        ratt.addFlashAttribute("mensaje", "Reserva modificada correctamente");
        return "redirect:/clientes/misReservas";
    }
	
	
}
