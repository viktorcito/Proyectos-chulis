// src/main/java/com/tuempresa/vacantes/repository/SolicitudRepository.java
package com.tuempresa.vacantes.repository;

import com.tuempresa.vacantes.entity.Solicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SolicitudRepository extends JpaRepository<Solicitud, Integer> {
    List<Solicitud> findAllByUsuarioEmail(String email);
    List<Solicitud> findAllByVacanteIdVacante(Integer idVacante);
}

