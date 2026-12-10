package com.kingdomjerseys.ecommerce.model;

import java.time.LocalDateTime;
import java.util.List;

public record Pedido(
        Long id,
        String clienteCorreo,
        LocalDateTime fecha,
        String estado,
        String nombreCliente,
        String correo,
        String direccionEnvio,
        String tarjetaUltimos4,
        int total,
        List<DetallePedido> detalles
) {
}
