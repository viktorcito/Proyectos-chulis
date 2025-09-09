// src/main/java/com/tuempresa/vacantes/service/EmpresaServiceImpl.java
package com.tuempresa.vacantes.service;
import com.tuempresa.vacantes.dto.*;
import com.tuempresa.vacantes.entity.Empresa;
import com.tuempresa.vacantes.entity.Usuario;
import com.tuempresa.vacantes.repository.EmpresaRepository;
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
public class EmpresaServiceImpl implements EmpresaService {
  private final EmpresaRepository repo;
  private final UsuarioRepository userRepo;
  private final BCryptPasswordEncoder encoder;

  @Override
  public List<EmpresaResponse> listar() {
    return repo.findAll().stream()
      .map(this::toDto)
      .collect(Collectors.toList());
  }

  @Override
  public EmpresaResponse crear(EmpresaRequest req) {
    // 1) validar usuario único
    if (userRepo.existsById(req.getEmail()))
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email ya registrado");
    // 2) crear usuario
    Usuario u = Usuario.builder()
      .email(req.getEmail())
      .nombre(req.getNombreContacto())
      .apellidos(req.getApellidosContacto())
      .password(encoder.encode(req.getPassword()))
      .enabled(1)
      .rol(Usuario.Rol.EMPRESA)
      .build();
    userRepo.save(u);
    // 3) crear empresa
    Empresa e = Empresa.builder()
      .cif(req.getCif())
      .nombreEmpresa(req.getNombreEmpresa())
      .direccionFiscal(req.getDireccion())
      .pais(req.getPais())
      .usuario(u)
      .build();
    e = repo.save(e);
    return toDto(e);
  }

  @Override
  public EmpresaResponse actualizar(Integer id, EmpresaRequest req) {
    Empresa e = repo.findById(id)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Empresa no encontrada"));
    e.setCif(req.getCif());
    e.setNombreEmpresa(req.getNombreEmpresa());
    e.setDireccionFiscal(req.getDireccion());
    e.setPais(req.getPais());
    // si cambiamos email/contacto: también habría que actualizar el Usuario…
    e = repo.save(e);
    return toDto(e);
  }

  @Override
  public void eliminar(Integer id) {
    if (!repo.existsById(id))
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Empresa no encontrada");
    repo.deleteById(id);
  }

  private EmpresaResponse toDto(Empresa e) {
    Usuario u = e.getUsuario();
    return EmpresaResponse.builder()
      .idEmpresa(e.getIdEmpresa())
      .cif(e.getCif())
      .nombreEmpresa(e.getNombreEmpresa())
      .direccionFiscal(e.getDireccionFiscal())
      .pais(e.getPais())
      .contactoEmail(u.getEmail())
      .contactoNombre(u.getNombre())
      .contactoApellidos(u.getApellidos())
      .build();
  }
}
