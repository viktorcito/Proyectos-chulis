package micoservicio.modelo.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import micoservicio.modelo.entities.Comercial;
import micoservicio.modelo.entities.Pedido;
import micoservicio.repository.ComercialRepository;
import micoservicio.repository.PedidoRepository;

@Service
public class ComercialServiceImpl implements ComercialService {

    @Autowired
    ComercialRepository comercialRepo;
    
    @Autowired
    PedidoRepository pedidoRepo;

    @Override
    public Comercial altaComercial(Comercial c) {
        
        return comercialRepo.save(c);
    }

    @Override
    public boolean eliminarComercial(int idComercial) {
        
        long contador = pedidoRepo.countByComercial_IdComercial(idComercial);
        if(contador == 0) {
            
            comercialRepo.deleteById(idComercial);
            return true;
        }
        
        return false;
    }

    @Override
    public Comercial buscarComercial(int idComercial) {
        return comercialRepo.findById(idComercial).orElse(null);
    }

    @Override
    public List<Comercial> comercialesByCliente(int idCliente) {
        return comercialRepo.findComercialesByCliente(idCliente);
    }

    @Override
    public List<Comercial> comercialesSinPedidos() {
        return comercialRepo.findComercialesSinPedidos();
    }

    @Override
    public List<Pedido> pedidosDeComercial(int idComercial) {
        
        return pedidoRepo.findByComercial_IdComercial(idComercial);
    }

    @Override
    public Map<String, Double> totalPedidosPorComercial() {
        

        List<Pedido> todosPedidos = pedidoRepo.findAll();
        
        
        Map<String, Double> resultado = 
                todosPedidos.stream()
                            .collect(Collectors.groupingBy(
                               p -> p.getComercial().getNombre() 
                                    + " " + p.getComercial().getApellido1()
                                    + (p.getComercial().getApellido2() == null ? "" : " "+p.getComercial().getApellido2()),
                               Collectors.summingDouble(Pedido::getImporte)
                            ));
        return resultado;
    }

}
