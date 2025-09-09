// src/main/java/com/tuempresa/vacantes/dto/VacanteResponse.java
package com.tuempresa.vacantes.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VacanteResponse {
    private Integer idVacante;
    private String nombre;
    private String descripcion;
    private LocalDate fecha;
    private double salario;
    private String estatus;
    private boolean destacado;
    private String imagen;
    private String detalles;
    private CategoriaResponse categoria;
    private EmpresaResponse empresa;
}

