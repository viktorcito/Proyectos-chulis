// src/main/java/com/tuempresa/vacantes/entity/Empresa.java
package com.tuempresa.vacantes.entity;


import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "Empresas")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Empresa {
	  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
	  @Column(name = "id_empresa")
	  private Integer idEmpresa;

  @Column(nullable = false, unique = true, length = 10)
  private String cif;

  @Column(name = "nombre_empresa", nullable = false, length = 100)
  private String nombreEmpresa;

  @Column(name = "direccion_fiscal", length = 100)
  private String direccionFiscal;

  @Column(length = 45)
  private String pais;

  // <<< Aquí la relación:
  @OneToOne
  @JoinColumn(name = "email", referencedColumnName = "email", nullable = false)
  @JsonIgnore
  private Usuario usuario;
  
//← aquí: relación con VACANTES
 @OneToMany(
   mappedBy = "empresa",
   cascade = CascadeType.REMOVE,
   orphanRemoval = true
 )
 @JsonIgnore
 private List<Vacante> vacantes = new ArrayList<>();
}
