package com.kingdomjerseys.ecommerce.controller.api;

import com.kingdomjerseys.ecommerce.dto.ClienteResponse;
import com.kingdomjerseys.ecommerce.dto.LoginRequest;
import com.kingdomjerseys.ecommerce.dto.RegistroRequest;
import com.kingdomjerseys.ecommerce.dto.TokenResponse;
import com.kingdomjerseys.ecommerce.service.ClienteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api")
public class AuthApiController {
    private final ClienteService clienteService;

    public AuthApiController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping("/clientes")
    public ResponseEntity<ClienteResponse> registrar(@Valid @RequestBody RegistroRequest req) {
        ClienteResponse creado = clienteService.registrar(req);
        URI ubicacion = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/api/clientes/me").build().toUri();
        return ResponseEntity.created(ubicacion).body(creado);
    }

    @PostMapping("/auth/login")
    public ResponseEntity<TokenResponse> login(@Valid @RequestBody LoginRequest req) {
        return ResponseEntity.status(HttpStatus.OK).body(clienteService.login(req));
    }
}
