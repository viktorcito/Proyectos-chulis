// src/main/java/com/tuempresa/vacantes/controller/AdminUsuarioController.java
package com.tuempresa.vacantes.controller;
import com.tuempresa.vacantes.dto.UsuarioRequest;
import com.tuempresa.vacantes.dto.UsuarioResponse;
import com.tuempresa.vacantes.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/usuarios")
@RequiredArgsConstructor
public class AdminUsuarioController {
  private final UsuarioService svc;

  @GetMapping
  public ResponseEntity<List<UsuarioResponse>> listar() {
    return ResponseEntity.ok(svc.listar());
  }

  @PutMapping("/{email}")
  public ResponseEntity<UsuarioResponse> actualizar(
    @PathVariable String email,
    @RequestBody UsuarioRequest req) {
    return ResponseEntity.ok(svc.actualizar(email, req));
  }

  @DeleteMapping("/{email}")
  public ResponseEntity<Void> deshabilitar(@PathVariable String email) {
    svc.deshabilitar(email);
    return ResponseEntity.noContent().build();
  }
}
