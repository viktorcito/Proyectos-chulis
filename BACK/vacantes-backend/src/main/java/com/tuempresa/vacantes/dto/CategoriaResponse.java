// src/main/java/com/tuempresa/vacantes/dto/CategoriaResponse.java
package com.tuempresa.vacantes.dto;

import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class CategoriaResponse {
  private Integer idCategoria;
  private String nombre;
  private String descripcion;
}
