// src/main/java/com/tuempresa/vacantes/controller/VacanteEmpresaController.java
package com.tuempresa.vacantes.controller;

import com.tuempresa.vacantes.dto.VacanteRequest;
import com.tuempresa.vacantes.dto.VacanteResponse;
import com.tuempresa.vacantes.service.VacanteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/empresa/vacantes")
@RequiredArgsConstructor
public class VacanteEmpresaController {

	private final VacanteService vacService;

	/** GET lista *solo* las vacantes de la empresa autenticada */
	@GetMapping
	public ResponseEntity<List<VacanteResponse>> listarPorEmpresa(Principal principal) {
		String emailEmpresa = principal.getName();
		List<VacanteResponse> lista = vacService.listarPorEmpresa(emailEmpresa);
		return ResponseEntity.ok(lista);
	}

	/** POST crea una vacante, asociada automáticamente a la empresa logada */
	@PostMapping
	public ResponseEntity<VacanteResponse> crear(@RequestBody VacanteRequest req, Principal principal) {

		VacanteResponse v = vacService.crearParaEmpresa(req, principal.getName());
		return ResponseEntity.status(HttpStatus.CREATED).body(v);
	}
}
