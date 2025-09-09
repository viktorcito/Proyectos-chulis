// src/main/java/com/tuempresa/vacantes/repository/VacanteRepository.java
package com.tuempresa.vacantes.repository;

import com.tuempresa.vacantes.entity.Vacante;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VacanteRepository extends JpaRepository<Vacante, Integer> {
    // Spring Data JPA construye la query basándose en la propiedad empresa.usuario.email
    List<Vacante> findAllByEmpresaUsuarioEmail(String email);
}



