package com.kingdomjerseys.ecommerce.dto;

import java.time.LocalDateTime;

public record PedidoResumenResponse(
        Long id,
        LocalDateTime fecha,
        String estado,
        int articulos,
        int total
) {
}
