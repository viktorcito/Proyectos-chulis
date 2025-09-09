package micoservicio.modelo.service;

import java.util.List;
import java.util.Map;

import micoservicio.modelo.entities.Comercial;
import micoservicio.modelo.entities.Pedido;

public interface ComercialService {
    
   
    Comercial altaComercial(Comercial c);
    
    
    boolean eliminarComercial(int idComercial);
    
    
    Comercial buscarComercial(int idComercial);
    
    
    List<Comercial> comercialesByCliente(int idCliente);
    
   
    List<Comercial> comercialesSinPedidos();
    
    
    List<Pedido> pedidosDeComercial(int idComercial);

    
    Map<String, Double> totalPedidosPorComercial();
    
}

