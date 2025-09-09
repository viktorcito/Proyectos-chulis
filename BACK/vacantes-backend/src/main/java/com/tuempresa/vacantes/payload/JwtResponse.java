package com.tuempresa.vacantes.payload;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.security.core.GrantedAuthority;
import java.util.Collection;

@Data
@AllArgsConstructor
public class JwtResponse {
  private String token;
  private String email;
  private Collection<? extends GrantedAuthority> roles;
}
