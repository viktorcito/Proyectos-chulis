// src/main/java/com/tuempresa/vacantes/service/CategoriaServiceImpl.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.*;
import com.tuempresa.vacantes.entity.Categoria;
import com.tuempresa.vacantes.repository.CategoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoriaServiceImpl implements CategoriaService {
  private final CategoriaRepository repo;

  @Override
  public List<CategoriaResponse> listar() {
    return repo.findAll().stream()
      .map(c -> CategoriaResponse.builder()
        .idCategoria(c.getIdCategoria())
        .nombre(c.getNombre())
        .descripcion(c.getDescripcion())
        .build())
      .collect(Collectors.toList());
  }

  @Override
  public CategoriaResponse crear(CategoriaRequest req) {
    Categoria c = Categoria.builder()
      .nombre(req.getNombre())
      .descripcion(req.getDescripcion())
      .build();
    c = repo.save(c);
    return new CategoriaResponse(c.getIdCategoria(), c.getNombre(), c.getDescripcion());
  }

  @Override
  public CategoriaResponse actualizar(Integer id, CategoriaRequest req) {
    Categoria c = repo.findById(id)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Categoría no encontrada"));
    c.setNombre(req.getNombre());
    c.setDescripcion(req.getDescripcion());
    c = repo.save(c);
    return new CategoriaResponse(c.getIdCategoria(), c.getNombre(), c.getDescripcion());
  }

  @Override
  public void eliminar(Integer id) {
    if (!repo.existsById(id))
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Categoría no encontrada");
    repo.deleteById(id);
  }
}
