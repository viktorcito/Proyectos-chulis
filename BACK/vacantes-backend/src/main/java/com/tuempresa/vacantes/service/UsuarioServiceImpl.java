// src/main/java/com/tuempresa/vacantes/service/UsuarioServiceImpl.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.*;
import com.tuempresa.vacantes.entity.Usuario;
import com.tuempresa.vacantes.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UsuarioServiceImpl implements UsuarioService {
  private final UsuarioRepository repo;
  private final BCryptPasswordEncoder encoder;

  @Override
  public List<UsuarioResponse> listar() {
    return repo.findAll().stream()
      .map(u -> new UsuarioResponse(
        u.getEmail(), u.getNombre(), u.getApellidos(),
        u.getRol().name(), u.getEnabled()==1, u.getFechaRegistro()
      ))
      .collect(Collectors.toList());
  }

  @Override
  public UsuarioResponse actualizar(String email, UsuarioRequest req) {
    Usuario u = repo.findById(email)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));
    u.setNombre(req.getNombre());
    u.setApellidos(req.getApellidos());
    if (req.getPassword()!=null && !req.getPassword().isBlank())
      u.setPassword(encoder.encode(req.getPassword()));
    u.setRol(Usuario.Rol.valueOf(req.getRol()));
    u = repo.save(u);
    return new UsuarioResponse(
      u.getEmail(), u.getNombre(), u.getApellidos(),
      u.getRol().name(), u.getEnabled()==1, u.getFechaRegistro()
    );
  }

  @Override
  public void deshabilitar(String email) {
    Usuario u = repo.findById(email)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));
    u.setEnabled(0);
    repo.save(u);
  }
}
