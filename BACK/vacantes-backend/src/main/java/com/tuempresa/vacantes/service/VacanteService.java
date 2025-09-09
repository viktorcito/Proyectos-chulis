// src/main/java/com/tuempresa/vacantes/service/VacanteService.java
package com.tuempresa.vacantes.service;

import com.tuempresa.vacantes.dto.VacanteRequest;
import com.tuempresa.vacantes.dto.VacanteResponse;
import java.util.List;

public interface VacanteService {
  List<VacanteResponse> listarTodas();                         // tu List<T> general
  VacanteResponse crearParaEmpresa(VacanteRequest req, String emailEmpresa);
  List<VacanteResponse> listarPorEmpresa(String emailEmpresa);
}
