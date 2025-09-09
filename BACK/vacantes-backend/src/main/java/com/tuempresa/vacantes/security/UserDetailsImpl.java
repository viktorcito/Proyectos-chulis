package com.tuempresa.vacantes.security;

import com.tuempresa.vacantes.entity.Usuario;
import lombok.Getter;
import org.springframework.security.core.*;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.List;
import java.util.*;

@Getter
public class UserDetailsImpl implements UserDetails {
  private final String email;
  private final String password;
  private final List<GrantedAuthority> authorities;
  private final boolean enabled;

  public UserDetailsImpl(Usuario u) {
    this.email = u.getEmail();
    this.password = u.getPassword();
    this.enabled = u.getEnabled() == 1;
    this.authorities = List.of(new SimpleGrantedAuthority("ROLE_" + u.getRol().name()));
  }

  public static UserDetailsImpl build(Usuario u) {
    return new UserDetailsImpl(u);
  }

  @Override public Collection<? extends GrantedAuthority> getAuthorities() { return authorities; }
  @Override public String getUsername() { return email; }
  @Override public String getPassword() { return password; }
  @Override public boolean isAccountNonExpired() { return true; }
  @Override public boolean isAccountNonLocked() { return enabled; }
  @Override public boolean isCredentialsNonExpired() { return true; }
  @Override public boolean isEnabled() { return enabled; }
}
