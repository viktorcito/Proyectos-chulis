package com.tuempresa.vacantes.repository;

import com.tuempresa.vacantes.entity.Empresa;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmpresaRepository extends JpaRepository<Empresa, Integer> {
  
  /**
   * Comprueba si ya existe una Empresa con el CIF indicado.
   * @param cif el CIF a buscar
   * @return true si ya hay una empresa con ese CIF, false en caso contrario
   */
  boolean existsByCif(String cif);
  Optional<Empresa> findByUsuarioEmail(String email);

}

