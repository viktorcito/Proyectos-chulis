package micoservicio.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import micoservicio.modelo.entities.Comercial;

public interface ComercialRepository extends JpaRepository<Comercial, Integer> {

    
    @Query("SELECT c FROM Comercial c WHERE c.idComercial NOT IN (SELECT p.comercial.idComercial FROM Pedido p)")
    List<Comercial> findComercialesSinPedidos();

    
    @Query("SELECT DISTINCT c FROM Comercial c JOIN Pedido p ON c.idComercial = p.comercial.idComercial WHERE p.cliente.idCliente = ?1")
    List<Comercial> findComercialesByCliente(int idCliente);

}
