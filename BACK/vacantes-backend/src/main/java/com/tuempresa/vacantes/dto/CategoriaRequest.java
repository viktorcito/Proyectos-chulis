package com.tuempresa.vacantes.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoriaRequest {
  private String nombre;
  private String descripcion;
}
