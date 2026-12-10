package com.kingdomjerseys.ecommerce.controller.api;

import com.kingdomjerseys.ecommerce.dto.ClienteResponse;
import com.kingdomjerseys.ecommerce.dto.DireccionRequest;
import com.kingdomjerseys.ecommerce.service.ClienteService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/api/clientes/me")
public class ClienteApiController {
    private final ClienteService clienteService;

    public ClienteApiController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @GetMapping
    public ClienteResponse perfil(Principal principal) {
        return clienteService.perfil(principal.getName());
    }

    @PutMapping("/direccion")
    public ClienteResponse guardarDireccion(Principal principal, @Valid @RequestBody DireccionRequest req) {
        return clienteService.guardarDireccion(principal.getName(), req);
    }
}
