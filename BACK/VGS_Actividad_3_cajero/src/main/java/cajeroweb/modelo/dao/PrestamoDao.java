package cajeroweb.modelo.dao;

import cajeroweb.modelo.entidades.Prestamo;

import cajeroweb.modelo.entidades.Cuenta;

import java.util.List;

public interface PrestamoDao {
    int insertarPrestamo(Prestamo prestamo);
    
    Prestamo buscarPrestamoPorId(int idPrestamo);
    
    List<Prestamo> buscarPrestamosPorCuenta(int idCuenta);
    
    int eliminarPrestamo(int idPrestamo);
}

