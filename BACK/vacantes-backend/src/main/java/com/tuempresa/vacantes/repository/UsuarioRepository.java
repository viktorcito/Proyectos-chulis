package com.tuempresa.vacantes.repository;

import com.tuempresa.vacantes.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, String> { }

