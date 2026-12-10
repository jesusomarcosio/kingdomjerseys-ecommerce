package com.kingdomjerseys.ecommerce.dto;

public record DetallePedidoResponse(
        String slug,
        String nombre,
        String talla,
        int cantidad,
        int precioUnitario,
        int subtotal
) {
}
