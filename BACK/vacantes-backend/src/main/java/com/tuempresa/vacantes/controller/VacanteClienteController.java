package com.tuempresa.vacantes.controller;

import com.tuempresa.vacantes.entity.Vacante;
import com.tuempresa.vacantes.repository.VacanteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cliente/vacantes")
@RequiredArgsConstructor
public class VacanteClienteController {

  private final VacanteRepository vacanteRepo;

  @GetMapping
  public ResponseEntity<List<Vacante>> listarVacantes() {
    List<Vacante> todas = vacanteRepo.findAll();
    return ResponseEntity.ok(todas);
  }
  
  /** GET /api/cliente/vacantes → devuelve DTO en lugar de la entidad 
  @GetMapping
  public ResponseEntity<List<VacanteResponse>> listarVacantes() {
    List<VacanteResponse> todas = vacService.listarTodas();
    return ResponseEntity.ok(todas);
  }
  */
  
}
