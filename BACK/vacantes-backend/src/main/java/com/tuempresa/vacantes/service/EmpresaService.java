// src/main/java/com/tuempresa/vacantes/service/EmpresaService.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.EmpresaRequest;   // ya lo tienes
import com.tuempresa.vacantes.dto.EmpresaResponse;
import java.util.List;

public interface EmpresaService {
  List<EmpresaResponse> listar();
  EmpresaResponse crear(EmpresaRequest req);
  EmpresaResponse actualizar(Integer id, EmpresaRequest req);
  void eliminar(Integer id);
}
