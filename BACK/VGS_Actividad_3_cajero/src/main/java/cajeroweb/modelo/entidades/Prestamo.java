package cajeroweb.modelo.entidades;

import java.io.Serializable;
import java.util.Date;

import jakarta.persistence.*;

import lombok.*;

@Entity
@Table(name = "prestamos")
@Data

@NoArgsConstructor
@AllArgsConstructor
public class Prestamo implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_prestamo")
    
    private int idPrestamo;

    private String descripcion;

    @Column(name = "cantidad_prestamo")
    private double cantidadPrestamo;
    

    @Column(name = "fecha_prestamo")
    private Date fechaPrestamo;
    

    @Column(name = "tasa_interes_anual")
    private double tasaInteresAnual;

    @Column(name = "plazo_meses")
    private int plazoMeses;
    

    @Column(name = "tipo_cuota")
    private String tipoCuota;

    @ManyToOne
    @JoinColumn(name = "id_cuenta")
    private Cuenta cuenta;
}
