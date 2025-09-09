// src/main/java/com/tuempresa/vacantes/service/SolicitudService.java
package com.tuempresa.vacantes.service;

import com.tuempresa.vacantes.dto.SolicitudRequest;
import com.tuempresa.vacantes.dto.SolicitudResponse;
import java.util.List;

public interface SolicitudService {
    SolicitudResponse crear(SolicitudRequest req, String emailUsuario);
    List<SolicitudResponse> listarPorUsuario(String emailUsuario);
    List<SolicitudResponse> listarPorVacante(Integer idVacante);
}
