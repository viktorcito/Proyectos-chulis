// src/main/java/com/tuempresa/vacantes/controller/SolicitudController.java
package com.tuempresa.vacantes.controller;

import com.tuempresa.vacantes.dto.SolicitudRequest;
import com.tuempresa.vacantes.dto.SolicitudResponse;
import com.tuempresa.vacantes.service.SolicitudService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class SolicitudController {
  private final SolicitudService solService;

  // POST /api/cliente/solicitudes
  @PostMapping("/cliente/solicitudes")
  public ResponseEntity<SolicitudResponse> crear(
      @RequestBody SolicitudRequest req,
      Principal principal
  ) {
    SolicitudResponse resp = solService.crear(req, principal.getName());
    return ResponseEntity.status(HttpStatus.CREATED).body(resp);
  }

  // GET /api/cliente/solicitudes
  @GetMapping("/cliente/solicitudes")
  public ResponseEntity<List<SolicitudResponse>> listarUsuario(Principal principal) {
    return ResponseEntity.ok(solService.listarPorUsuario(principal.getName()));
  }

  // GET /api/empresa/solicitudes/{vacanteId}
  @GetMapping("/empresa/solicitudes/{vacanteId}")
  public ResponseEntity<List<SolicitudResponse>> listarVacante(
      @PathVariable Integer vacanteId
  ) {
    return ResponseEntity.ok(solService.listarPorVacante(vacanteId));
  }
}
