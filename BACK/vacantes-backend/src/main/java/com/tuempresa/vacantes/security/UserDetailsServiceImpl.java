package com.tuempresa.vacantes.security;

import com.tuempresa.vacantes.entity.Usuario;
import com.tuempresa.vacantes.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {
  private final UsuarioRepository usuarioRepo;

  @Override
  public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
    Usuario u = usuarioRepo.findById(email)
      .orElseThrow(() -> new UsernameNotFoundException("No existe usuario: " + email));
    return UserDetailsImpl.build(u);
  }
}
