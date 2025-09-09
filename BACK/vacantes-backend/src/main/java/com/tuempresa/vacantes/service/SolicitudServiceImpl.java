// src/main/java/com/tuempresa/vacantes/service/SolicitudServiceImpl.java
package com.tuempresa.vacantes.service;

import com.tuempresa.vacantes.dto.*;
import com.tuempresa.vacantes.entity.*;
import com.tuempresa.vacantes.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SolicitudServiceImpl implements SolicitudService {
  private final SolicitudRepository solRepo;
  private final VacanteRepository vacRepo;
  private final UsuarioRepository usrRepo;

  @Override
  public SolicitudResponse crear(SolicitudRequest req, String emailUsuario) {
    Vacante v = vacRepo.findById(req.getVacanteId())
      .orElseThrow(() ->
        new ResponseStatusException(HttpStatus.BAD_REQUEST, "Vacante no encontrada"));
    Usuario u = usrRepo.findById(emailUsuario)
      .orElseThrow(() ->
        new ResponseStatusException(HttpStatus.BAD_REQUEST, "Usuario no encontrado"));

    Solicitud s = Solicitud.builder()
      .vacante(v)
      .usuario(u)
      .archivo(req.getArchivo())
      .comentarios(req.getComentarios())
      .curriculum(req.getCurriculum())
      .fecha(LocalDate.now())          // Opción A: servidor marca la fecha
      .estado(0)                      // presentada
      .build();

    Solicitud saved = solRepo.save(s);
    return mapToDto(saved);
  }

  @Override
  public List<SolicitudResponse> listarPorUsuario(String emailUsuario) {
    return solRepo.findAllByUsuarioEmail(emailUsuario)
      .stream()
      .map(this::mapToDto)
      .collect(Collectors.toList());
  }

  @Override
  public List<SolicitudResponse> listarPorVacante(Integer idVacante) {
    return solRepo.findAllByVacanteIdVacante(idVacante)
      .stream()
      .map(this::mapToDto)
      .collect(Collectors.toList());
  }

  private SolicitudResponse mapToDto(Solicitud s) {
    return SolicitudResponse.builder()
      .idSolicitud(s.getIdSolicitud())
      .fecha(s.getFecha())
      .archivo(s.getArchivo())
      .comentarios(s.getComentarios())
      .curriculum(s.getCurriculum())
      .vacanteId(s.getVacante().getIdVacante())
      .vacanteNombre(s.getVacante().getNombre())
      .usuarioEmail(s.getUsuario().getEmail())
      .usuarioNombre(s.getUsuario().getNombre())
      .usuarioApellidos(s.getUsuario().getApellidos())
      .build();
  }
}
