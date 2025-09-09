// src/main/java/com/tuempresa/vacantes/dto/EmpresaResponse.java
package com.tuempresa.vacantes.dto;
import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class EmpresaResponse {
  private Integer idEmpresa;
  private String cif;
  private String nombreEmpresa;
  private String direccionFiscal;
  private String pais;
  // datos de contacto (usuario asociado)
  private String contactoEmail;
  private String contactoNombre;
  private String contactoApellidos;
}
