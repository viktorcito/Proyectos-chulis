package com.tuempresa.vacantes.controller;

import com.tuempresa.vacantes.dto.EmpresaRequest;
import com.tuempresa.vacantes.entity.Empresa;
import com.tuempresa.vacantes.entity.Usuario;
import com.tuempresa.vacantes.payload.*;
import com.tuempresa.vacantes.repository.EmpresaRepository;
import com.tuempresa.vacantes.repository.UsuarioRepository;
import com.tuempresa.vacantes.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

  private final AuthenticationManager authManager;
  private final UsuarioRepository usuarioRepo;
  private final JwtUtils jwtUtils;
  private final BCryptPasswordEncoder encoder;
  private final EmpresaRepository empresaRepo;

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody LoginRequest req) {
    Authentication auth = authManager.authenticate(
      new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
    String token = jwtUtils.generateToken((com.tuempresa.vacantes.security.UserDetailsImpl) auth.getPrincipal());
    return ResponseEntity.ok(new JwtResponse(token, req.getEmail(), auth.getAuthorities()));
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@RequestBody SignupRequest req) {
    if (usuarioRepo.existsById(req.getEmail())) {
      return ResponseEntity
        .badRequest()
        .body(new MessageResponse("Error: email ya registrado"));
    }
    Usuario u = Usuario.builder()
      .email(req.getEmail())
      .nombre(req.getNombre())
      .apellidos(req.getApellidos())
      .password(encoder.encode(req.getPassword()))
      .enabled(1)
      .rol(Usuario.Rol.CLIENTE)
      .build();
    usuarioRepo.save(u);
    return ResponseEntity.ok(new MessageResponse("Usuario registrado con éxito"));
  }
  
  @PostMapping("/registerEmpresa")
  public ResponseEntity<?> registerEmpresa(@RequestBody EmpresaRequest req) {
    // 0) Validar CIF único
    if (empresaRepo.existsByCif(req.getCif())) {
      return ResponseEntity
        .badRequest()
        .body(new MessageResponse("Error: CIF ya registrado"));
    }
    // 1) Crear el Usuario con rol EMPRESA
    if (usuarioRepo.existsById(req.getEmail())) {
      return ResponseEntity
        .badRequest()
        .body(new MessageResponse("Error: email ya registrado"));
    }
    Usuario u = Usuario.builder()
      .email(req.getEmail())
      .nombre(req.getNombreContacto())
      .apellidos(req.getApellidosContacto())
      .password(encoder.encode(req.getPassword()))
      .enabled(1)
      .rol(Usuario.Rol.EMPRESA)
      .build();
    usuarioRepo.save(u);

    // 2) Crear la Empresa y ligar al usuario recién creado
    Empresa e = Empresa.builder()
      .cif(req.getCif())
      .nombreEmpresa(req.getNombreEmpresa())
      .direccionFiscal(req.getDireccion())
      .pais(req.getPais())
      .usuario(u)                            // <–– **MUY IMPORTANTE**
      .build();
    empresaRepo.save(e);

    return ResponseEntity.ok(new MessageResponse("Empresa registrada con éxito"));
  }



  
}

