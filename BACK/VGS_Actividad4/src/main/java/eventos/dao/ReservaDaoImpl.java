package eventos.dao;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import eventos.entidades.Reserva;
import eventos.repository.ReservaRepository;

@Repository
public class ReservaDaoImpl implements ReservaDao {

	@Autowired
    private ReservaRepository reservaRepo;

	@Override
	public Reserva guardarReserva(Reserva reserva) {
		// TODO Auto-generated method stub
		return reservaRepo.save(reserva);
	}

	@Override
	public void eliminarReserva(int idReserva) {
		// TODO Auto-generated method stub
		reservaRepo.deleteById(idReserva);
	}

	@Override
	public Reserva buscarReservaPorId(int idReserva) {
		// TODO Auto-generated method stub
		return reservaRepo.findById(idReserva).orElse(null);
	}

	@Override
	public List<Reserva> buscarReservasPorUsuario(String username) {
		// TODO Auto-generated method stub
		return reservaRepo.findByUsuarioUsername(username);
	}

	@Override
	public List<Reserva> listAll() {
		// TODO Auto-generated method stub
		return reservaRepo.findAll();
	}
	
	
}
