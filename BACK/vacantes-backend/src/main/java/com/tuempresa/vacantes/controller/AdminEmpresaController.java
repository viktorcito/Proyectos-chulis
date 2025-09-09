// src/main/java/com/tuempresa/vacantes/controller/AdminEmpresaController.java
package com.tuempresa.vacantes.controller;
import com.tuempresa.vacantes.dto.EmpresaRequest;
import com.tuempresa.vacantes.dto.EmpresaResponse;
import com.tuempresa.vacantes.service.EmpresaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/empresas")
@RequiredArgsConstructor
public class AdminEmpresaController {
  private final EmpresaService svc;

  @GetMapping
  public ResponseEntity<List<EmpresaResponse>> listar() {
    return ResponseEntity.ok(svc.listar());
  }

  @PostMapping
  public ResponseEntity<EmpresaResponse> crear(@RequestBody EmpresaRequest req) {
    return ResponseEntity.status(HttpStatus.CREATED).body(svc.crear(req));
  }

  @PutMapping("/{id}")
  public ResponseEntity<EmpresaResponse> actualizar(
    @PathVariable Integer id,
    @RequestBody EmpresaRequest req) {
    return ResponseEntity.ok(svc.actualizar(id, req));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
    svc.eliminar(id);
    return ResponseEntity.noContent().build();
  }
}
