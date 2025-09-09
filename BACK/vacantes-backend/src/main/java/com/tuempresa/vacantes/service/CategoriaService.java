// src/main/java/com/tuempresa/vacantes/service/CategoriaService.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.CategoriaRequest;
import com.tuempresa.vacantes.dto.CategoriaResponse;
import java.util.List;

public interface CategoriaService {
  List<CategoriaResponse> listar();
  CategoriaResponse crear(CategoriaRequest req);
  CategoriaResponse actualizar(Integer id, CategoriaRequest req);
  void eliminar(Integer id);
}
