package com.tuempresa.vacantes.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class VacanteRequest {
  private String nombre;
  private String descripcion;
  private LocalDate fecha;
  private boolean destacado;
  private double salario;
  private Integer empresaId;
  private Integer categoriaId;
  private String imagen;
  private String detalles;
}

