package com.kingdomjerseys.ecommerce.dto;

public record CarritoItemResponse(
        Long id,
        String slug,
        String nombre,
        String imagen,
        String talla,
        int precioUnitario,
        int cantidad,
        int total
) {
}
