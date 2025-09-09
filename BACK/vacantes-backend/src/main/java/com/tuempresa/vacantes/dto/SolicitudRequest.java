package com.tuempresa.vacantes.dto;
import lombok.*;


@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class SolicitudRequest {
  private Integer vacanteId;
  private String archivo;
  private String comentarios;
  private String curriculum;
}
