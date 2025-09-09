package micoservicio.restcontroller;

import java.util.List;
import java.util.Map;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import micoservicio.modelo.dto.PedidoDto;
import micoservicio.modelo.entities.Comercial;
import micoservicio.modelo.entities.Pedido;
import micoservicio.modelo.service.ComercialService;

@RestController
@RequestMapping("/jefecomercial")
@CrossOrigin(origins = "*")
public class JefeComercialRestController {

    @Autowired
    ComercialService comercialService;

    @Autowired
    ModelMapper modelMapper;

    
    @PostMapping("/alta")
    public ResponseEntity<Comercial> alta(@RequestBody Comercial comercial) {
        Comercial c = comercialService.altaComercial(comercial);
        return new ResponseEntity<>(c, HttpStatus.CREATED);
    }
    
    
    @DeleteMapping("/eliminar/{idComercial}")
    public ResponseEntity<String> eliminar(@PathVariable int idComercial) {
        boolean eliminado = comercialService.eliminarComercial(idComercial);
        if(eliminado) {
            return ResponseEntity.ok("Comercial con id " + idComercial + " eliminado correctamente.");
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("No se puede eliminar el comercial con id " + idComercial + " porque tiene pedidos.");
        }
    }
    
    
    @GetMapping("/uno/{idComercial}")
    public ResponseEntity<Comercial> uno(@PathVariable int idComercial) {
        Comercial c = comercialService.buscarComercial(idComercial);
        if(c == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(c);
    }

    
    @GetMapping("/bycliente/{idCliente}")
    public ResponseEntity<List<Comercial>> byCliente(@PathVariable int idCliente){
        List<Comercial> lista = comercialService.comercialesByCliente(idCliente);
        return ResponseEntity.ok(lista);
    }

    
    @GetMapping("/sinpedidos")
    public ResponseEntity<List<Comercial>> sinPedidos(){
        List<Comercial> lista = comercialService.comercialesSinPedidos();
        return ResponseEntity.ok(lista);
    }

    
    @GetMapping("/pedidos/{idComercial}")
    public ResponseEntity<List<PedidoDto>> pedidosPorComercial(@PathVariable int idComercial){
        List<Pedido> pedidos = comercialService.pedidosDeComercial(idComercial);
        
        List<PedidoDto> listaDto = pedidos.stream()
                .map(p -> modelMapper.map(p, PedidoDto.class))
                .toList();
        
        return ResponseEntity.ok(listaDto);
    }

    
    @GetMapping("/totalpedidos")
    public ResponseEntity<Map<String, Double>> totalPedidos(){
        Map<String, Double> mapa = comercialService.totalPedidosPorComercial();
        return ResponseEntity.ok(mapa);
    }

}

