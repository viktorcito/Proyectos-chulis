package com.tuempresa.vacantes.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmpresaRequest {
    private String email;
    private String password;
    private String nombreContacto;
    private String apellidosContacto;
    private String cif;
    private String nombreEmpresa;
    private String direccion;
    private String pais;
}


