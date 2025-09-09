// src/main/java/com/tuempresa/vacantes/dto/EmpresaUpdateRequest.java
package com.tuempresa.vacantes.dto;

import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class EmpresaUpdateRequest {
    private String cif;
    private String nombreEmpresa;
    private String direccionFiscal;
    private String pais;
}
