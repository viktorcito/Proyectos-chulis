// src/main/java/com/tuempresa/vacantes/service/UsuarioService.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.UsuarioRequest;
import com.tuempresa.vacantes.dto.UsuarioResponse;
import java.util.List;

public interface UsuarioService {
  List<UsuarioResponse> listar();
  UsuarioResponse actualizar(String email, UsuarioRequest req);
  void deshabilitar(String email);
}
