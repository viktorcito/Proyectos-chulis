// src/main/java/com/tuempresa/vacantes/dto/UsuarioStatusRequest.java
package com.tuempresa.vacantes.dto;

import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class UsuarioStatusRequest {
    /** 1 = habilitado, 0 = deshabilitado */
    private int enabled;
}
