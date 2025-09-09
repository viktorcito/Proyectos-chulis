package com.tuempresa.vacantes.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import lombok.*;

@Entity
@Table(name = "Usuarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

  public enum Rol { EMPRESA, ADMON, CLIENTE }

  @Id @Column(length = 45)
  private String email;

  @Column(nullable = false, length = 45)
  private String nombre;

  @Column(nullable = false, length = 100)
  private String apellidos;

  @Column(nullable = false, length = 100)
  private String password;

  @Column(nullable = false)
  private int enabled = 1;

  @Column(name = "fecha_Registro")
  private LocalDate fechaRegistro;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 15)
  private Rol rol;
}

