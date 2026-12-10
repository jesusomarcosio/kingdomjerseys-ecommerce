package com.kingdomjerseys.ecommerce.controller.api;

import com.kingdomjerseys.ecommerce.dto.CantidadRequest;
import com.kingdomjerseys.ecommerce.dto.CarritoItemRequest;
import com.kingdomjerseys.ecommerce.dto.CarritoResponse;
import com.kingdomjerseys.ecommerce.service.CarritoApiService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/api/carrito")
public class CarritoApiController {
    private final CarritoApiService carritoService;

    public CarritoApiController(CarritoApiService carritoService) {
        this.carritoService = carritoService;
    }

    @GetMapping
    public CarritoResponse ver(Principal principal) {
        return carritoService.obtener(principal.getName());
    }

    @PostMapping("/items")
    public ResponseEntity<CarritoResponse> agregar(Principal principal,
                                                   @Valid @RequestBody CarritoItemRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(carritoService.agregar(principal.getName(), req));
    }

    @PatchMapping("/items/{itemId}")
    public CarritoResponse cambiarCantidad(Principal principal, @PathVariable Long itemId,
                                           @Valid @RequestBody CantidadRequest req) {
        return carritoService.cambiarCantidad(principal.getName(), itemId, req);
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Void> remover(Principal principal, @PathVariable Long itemId) {
        carritoService.remover(principal.getName(), itemId);
        return ResponseEntity.noContent().build();
    }
}
