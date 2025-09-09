// src/main/java/com/tuempresa/vacantes/dto/UsuarioResponse.java
package com.tuempresa.vacantes.dto;
import lombok.*;
import java.time.LocalDate;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class UsuarioResponse {
  private String email;
  private String nombre;
  private String apellidos;
  private String rol;
  private boolean enabled;
  private LocalDate fechaRegistro;
}
