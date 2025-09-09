package com.tuempresa.vacantes.payload;
import lombok.Data;

@Data
public class SignupRequest {
  private String email;
  private String nombre;
  private String apellidos;
  private String password;
}

