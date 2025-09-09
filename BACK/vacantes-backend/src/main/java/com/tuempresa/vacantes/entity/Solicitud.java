package com.tuempresa.vacantes.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import lombok.*;

@Entity
@Table(
  name = "Solicitudes",
  uniqueConstraints = @UniqueConstraint(columnNames = {"id_Vacante","email"})
)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Solicitud {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "id_solicitud")
  private Integer idSolicitud;

  @Column(nullable = false)
  private LocalDate fecha;

  @Column(nullable = false, length = 250)
  private String archivo;

  @Column(length = 2000)
  private String comentarios;

  @Column(nullable = false)
  private int estado;  

  @Column(length = 45)
  private String curriculum;

  @ManyToOne
  @JoinColumn(name = "id_Vacante", nullable = false)
  private Vacante vacante;

  @ManyToOne
  @JoinColumn(name = "email", nullable = false)
  private Usuario usuario;
}
