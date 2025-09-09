// src/main/java/com/tuempresa/vacantes/service/VacanteServiceImpl.java
package com.tuempresa.vacantes.service;

import com.tuempresa.vacantes.dto.*;
import com.tuempresa.vacantes.entity.*;
import com.tuempresa.vacantes.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VacanteServiceImpl implements VacanteService {
  private final VacanteRepository vacRepo;
  private final EmpresaRepository empRepo;
  private final CategoriaRepository catRepo;

  @Override
  public List<VacanteResponse> listarTodas() {
    return vacRepo.findAll()
      .stream()
      .map(this::mapToDto)
      .collect(Collectors.toList());
  }

  @Override
  public VacanteResponse crearParaEmpresa(VacanteRequest req, String emailEmpresa) {
    Empresa empresa = empRepo.findByUsuarioEmail(emailEmpresa)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Empresa no encontrada"));
    Categoria categoria = catRepo.findById(req.getCategoriaId())
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Categoría no encontrada"));

    Vacante v = Vacante.builder()
      .nombre(req.getNombre())
      .descripcion(req.getDescripcion())
      .fecha(req.getFecha())
      .destacado(req.isDestacado())
      .salario(req.getSalario())
      .empresa(empresa)
      .categoria(categoria)
      .imagen(req.getImagen())
      .detalles(req.getDetalles())
      .estatus(Vacante.Estatus.CREADA)
      .build();

    return mapToDto(vacRepo.save(v));
  }

  @Override
  public List<VacanteResponse> listarPorEmpresa(String emailEmpresa) {
    return vacRepo.findAllByEmpresaUsuarioEmail(emailEmpresa)
      .stream()
      .map(this::mapToDto)
      .collect(Collectors.toList());
  }

  private VacanteResponse mapToDto(Vacante v) {
	  CategoriaResponse cat = CategoriaResponse.builder()
      .idCategoria(v.getCategoria().getIdCategoria())
      .nombre(v.getCategoria().getNombre())
      .descripcion(v.getCategoria().getDescripcion())
      .build();

    Usuario u = v.getEmpresa().getUsuario();
    EmpresaResponse emp = EmpresaResponse.builder()
      .idEmpresa(v.getEmpresa().getIdEmpresa())
      .cif(v.getEmpresa().getCif())
      .nombreEmpresa(v.getEmpresa().getNombreEmpresa())
      .direccionFiscal(v.getEmpresa().getDireccionFiscal())
      .pais(v.getEmpresa().getPais())
      .contactoEmail(u.getEmail())
      .contactoNombre(u.getNombre())
      .contactoApellidos(u.getApellidos())
      .build();

    return VacanteResponse.builder()
      .idVacante(v.getIdVacante())
      .nombre(v.getNombre())
      .descripcion(v.getDescripcion())
      .fecha(v.getFecha())
      .salario(v.getSalario())
      .estatus(v.getEstatus().name())
      .destacado(v.isDestacado())
      .imagen(v.getImagen())
      .detalles(v.getDetalles())
      .categoria(cat)
      .empresa(emp)
      .build();
  }
}
