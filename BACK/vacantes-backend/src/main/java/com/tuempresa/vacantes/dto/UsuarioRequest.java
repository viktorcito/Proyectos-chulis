// src/main/java/com/tuempresa/vacantes/dto/UsuarioRequest.java
package com.tuempresa.vacantes.dto;
import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class UsuarioRequest {
  private String email;
  private String nombre;
  private String apellidos;
  private String password;
  private String rol;    // "EMPRESA","ADMON","CLIENTE"
}
