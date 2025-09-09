package cajeroweb.modelo.dao;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Repository;

import cajeroweb.modelo.entidades.Prestamo;


import cajeroweb.modelo.entidades.Cuenta;


import cajeroweb.modelo.repository.PrestamoRepository;

import java.util.List;

@Repository
public class PrestamoDaoImpl implements PrestamoDao {

	
	@Autowired
    private PrestamoRepository prepo;

    @Override
    public int insertarPrestamo(Prestamo prestamo) {
    	// TODO Auto-generated method stub
        try {
            prepo.save(prestamo);
            return 1;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }
    
    @Override
    public Prestamo buscarPrestamoPorId(int idPrestamo) {
    	// TODO Auto-generated method stub
        try {
            return prepo.findById(idPrestamo).orElse(null);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<Prestamo> buscarPrestamosPorCuenta(int idCuenta) {
    	// TODO Auto-generated method stub
        try {
            return prepo.findByCuentaIdCuenta(idCuenta);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int eliminarPrestamo(int idPrestamo) {
    	// TODO Auto-generated method stub
        try {
            if (prepo.existsById(idPrestamo)) {
                prepo.deleteById(idPrestamo);
                return 1;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

   
}
