package eventos.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import eventos.dao.EventoDao;
import eventos.entidades.Evento;

@Controller
@RequestMapping("/app/eventos")
public class EventoController {

	@Autowired
    private EventoDao eventoDao;
    
	@GetMapping("")
    public String listadoEventos(Model model) {
        model.addAttribute("eventos", eventoDao.buscarPorestado("ACEPTADO"));
        return "eventos/listaEventos"; 
    }
	
	@GetMapping("/alta")
    public String mostrarFormAlta(Model model) {
        model.addAttribute("evento", new Evento());
        
        return "eventos/formEvento";  
    }
	
	@PostMapping("/alta")
    public String guardarEvento(@ModelAttribute("evento") Evento evento,RedirectAttributes ratt) {
                                 
        
        evento.setEstado("ACEPTADO");
        
        if (evento.getDestacado() == null) {
            evento.setDestacado("N");
        }
       
        eventoDao.save(evento);
        ratt.addFlashAttribute("mensaje", "Evento dado de alta correctamente");
        return "redirect:/app/eventos";
    }
	
	 
    @GetMapping("/editar/{id}")
    public String editarEvento(@PathVariable("id") int idEvento, Model model) {
        Evento ev = eventoDao.buscarUno(idEvento);
        model.addAttribute("evento", ev);
        
        return "eventos/formEvento";
    }
    
    
    @PostMapping("/editar/{id}")
    public String actualizarEvento(@PathVariable("id") int idEvento,@ModelAttribute("evento") Evento evento, RedirectAttributes ratt) {  
                                                                 
        evento.setIdEvento(idEvento); 
        eventoDao.save(evento);
        ratt.addFlashAttribute("mensaje", "Evento actualizado");
        return "redirect:/app/eventos";
    }
    
    
    @GetMapping("/cancelar/{id}")
    public String cancelarEvento(@PathVariable("id") int idEvento,RedirectAttributes ratt) {
                                 
        Evento ev = eventoDao.buscarUno(idEvento);
        if(ev != null) {
            ev.setEstado("CANCELADO");
            eventoDao.save(ev);
            ratt.addFlashAttribute("mensaje", "Evento cancelado");
        }
        return "redirect:/app/eventos";
    }
    
    
    @GetMapping("/detalle/{id}")
    public String detalleEvento(@PathVariable("id") int idEvento,Model model) {
                                
        model.addAttribute("evento", eventoDao.buscarUno(idEvento));
        return "eventos/detalleEvento";
    }
	
	
	
	
	
}
