package com.kingdomjerseys.ecommerce.dto;

import java.time.LocalDateTime;
import java.util.List;

public record PedidoResponse(
        Long id,
        LocalDateTime fecha,
        String estado,
        String nombreCliente,
        String correo,
        String direccionEnvio,
        String tarjeta,
        int total,
        List<DetallePedidoResponse> detalles
) {
}
