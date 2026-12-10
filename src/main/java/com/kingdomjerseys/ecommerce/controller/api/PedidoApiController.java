package com.kingdomjerseys.ecommerce.controller.api;

import com.kingdomjerseys.ecommerce.dto.PedidoRequest;
import com.kingdomjerseys.ecommerce.dto.PedidoResponse;
import com.kingdomjerseys.ecommerce.dto.PedidoResumenResponse;
import com.kingdomjerseys.ecommerce.service.PedidoApiService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoApiController {
    private final PedidoApiService pedidoService;

    public PedidoApiController(PedidoApiService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @PostMapping
    public ResponseEntity<PedidoResponse> crear(Principal principal, @Valid @RequestBody PedidoRequest req) {
        PedidoResponse creado = pedidoService.crear(principal.getName(), req);
        URI ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}")
                .buildAndExpand(creado.id()).toUri();
        return ResponseEntity.created(ubicacion).body(creado);
    }

    @GetMapping
    public List<PedidoResumenResponse> listar(Principal principal) {
        return pedidoService.listar(principal.getName());
    }

    @GetMapping("/{id}")
    public PedidoResponse detalle(Principal principal, @PathVariable Long id) {
        return pedidoService.obtener(principal.getName(), id);
    }
}
