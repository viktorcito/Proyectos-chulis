package com.tuempresa.vacantes.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.*;

@Entity
@Table(name = "Vacantes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vacante {

  public enum Estatus { CREADA, CUBIERTA, CANCELADA }

  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id_vacante")
  private Integer idVacante;

  @Column(nullable = false, length = 200)
  private String nombre;

  @Column(columnDefinition = "TEXT", nullable = false)
  private String descripcion;

  @Column(nullable = false)
  private LocalDate fecha;

  @Column(nullable = false)
  private double salario;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private Estatus estatus;

  @Column(nullable = false)
  private boolean destacado;

  @Column(nullable = false, length = 250)
  private String imagen;

  @Column(columnDefinition = "TEXT", nullable = false)
  private String detalles;

  @ManyToOne
  @JoinColumn(name = "id_categoria", nullable = false)
  private Categoria categoria;

  @ManyToOne
  @JoinColumn(name = "id_empresa", nullable = false)
  private Empresa empresa;
  
//Añade esto AL FINAL de la clase:
 @OneToMany(
   mappedBy = "vacante",
   cascade = CascadeType.REMOVE,
   orphanRemoval = true
 )
 @JsonIgnore
 private List<Solicitud> solicitudes = new ArrayList<>();
}
