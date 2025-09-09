// src/main/java/com/tuempresa/vacantes/controller/AdminCategoriaController.java
package com.tuempresa.vacantes.controller;

import com.tuempresa.vacantes.dto.CategoriaRequest;
import com.tuempresa.vacantes.dto.CategoriaResponse;
import com.tuempresa.vacantes.service.CategoriaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/categorias")
@RequiredArgsConstructor
public class AdminCategoriaController {
  private final CategoriaService svc;

  @GetMapping
  public ResponseEntity<List<CategoriaResponse>> listar() {
    return ResponseEntity.ok(svc.listar());
  }

  @PostMapping
  public ResponseEntity<CategoriaResponse> crear(@RequestBody CategoriaRequest req) {
    CategoriaResponse c = svc.crear(req);
    return ResponseEntity.status(HttpStatus.CREATED).body(c);
  }

  @PutMapping("/{id}")
  public ResponseEntity<CategoriaResponse> actualizar(
      @PathVariable Integer id,
      @RequestBody CategoriaRequest req) {
    return ResponseEntity.ok(svc.actualizar(id, req));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
    svc.eliminar(id);
    return ResponseEntity.noContent().build();
  }
}
