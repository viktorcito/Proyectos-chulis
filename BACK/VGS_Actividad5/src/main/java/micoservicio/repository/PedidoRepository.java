package micoservicio.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import micoservicio.modelo.entities.Pedido;

public interface PedidoRepository extends JpaRepository<Pedido, Integer>{

	
    long countByComercial_IdComercial(int idComercial);

    
    List<Pedido> findByComercial_IdComercial(int idComercial);
	
	
}
