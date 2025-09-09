package micoservicio.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import micoservicio.modelo.entities.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Integer>{

}

