package cajeroweb.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import cajeroweb.modelo.entidades.Prestamo;
import cajeroweb.modelo.entidades.Cuenta;
import cajeroweb.modelo.dao.PrestamoDao;
import jakarta.servlet.http.HttpSession;
import java.util.Date;
import java.util.List;

@Controller
@RequestMapping("/prestamo")
public class PrestamoController {

    @Autowired
    private PrestamoDao prestamoDao;

    
    @GetMapping("/lista")
    public String verPrestamos(HttpSession session, Model model) {
        if (session.getAttribute("cuenta") == null) {
            return "redirect:/";
            
        }

        Cuenta cuenta = (Cuenta) session.getAttribute("cuenta");
        List<Prestamo> prestamos = prestamoDao.buscarPrestamosPorCuenta(cuenta.getIdCuenta());
        model.addAttribute("prestamos", prestamos);
        model.addAttribute("numeroCuenta", cuenta.getIdCuenta());
        model.addAttribute("saldo", cuenta.getSaldo());
        return "homePrestamo";
        
    }

    
    
    
    @GetMapping("/addPrestamo")
    public String mostrarFormularioPrestamo(HttpSession session, Model model) {
        if (session.getAttribute("cuenta") == null) {
            return "redirect:/";
            
        }
        return "FormAltaPrestamo";
        
    }

    
    @PostMapping("/addPrestamo")
    public String agregarPrestamo(
    		
            @RequestParam("descripcion") String descripcion,
            @RequestParam("cantidadPrestamo") double cantidadPrestamo,
            @RequestParam("tasaInteresAnual") double tasaInteresAnual,
            @RequestParam("plazoMeses") int plazoMeses,
            @RequestParam("tipoCuota") String tipoCuota,
            
            HttpSession session,
            Model model) {

        if (session.getAttribute("cuenta") == null) {
            return "redirect:/";
            
        }

        Cuenta cuenta = (Cuenta) session.getAttribute("cuenta");

        Prestamo prestamo = new Prestamo();
        prestamo.setDescripcion(descripcion);
        prestamo.setCantidadPrestamo(cantidadPrestamo);
        prestamo.setFechaPrestamo(new Date());
        prestamo.setTasaInteresAnual(tasaInteresAnual);
        prestamo.setPlazoMeses(plazoMeses);
        prestamo.setTipoCuota(tipoCuota);
        prestamo.setCuenta(cuenta);

        prestamoDao.insertarPrestamo(prestamo);

        return "redirect:/prestamo/lista";
    }

   
    @GetMapping("/eliminar/{idPrestamo}")
    public String eliminarPrestamo(@PathVariable int idPrestamo, HttpSession session, Model model) {
        if (session.getAttribute("cuenta") == null) {
            return "redirect:/";
        }

        prestamoDao.eliminarPrestamo(idPrestamo);
        return "redirect:/prestamo/lista";
    }
}
