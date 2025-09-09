package eventos.dao;

import java.util.List;

import eventos.entidades.Reserva;

public interface ReservaDao {
    Reserva guardarReserva(Reserva reserva);
    void eliminarReserva(int idReserva);
    Reserva buscarReservaPorId(int idReserva);
    List<Reserva> buscarReservasPorUsuario(String username);
    
    List<Reserva> listAll();
}
