// src/main/java/com/tuempresa/vacantes/dto/SolicitudResponse.java
package com.tuempresa.vacantes.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SolicitudResponse {
    private Integer idSolicitud;
    private LocalDate fecha;
    private String archivo;
    private String comentarios;
    private String curriculum;
    private Integer vacanteId;
    private String vacanteNombre;
    private String usuarioEmail;
    private String usuarioNombre;
    private String usuarioApellidos;
}

