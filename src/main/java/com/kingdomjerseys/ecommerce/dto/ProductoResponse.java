package com.kingdomjerseys.ecommerce.dto;

public record ProductoResponse(
        String slug,
        String nombre,
        String categoria,
        String descripcion,
        int precio,
        String imagen,
        String imagenDetalle,
        String material,
        String ajuste,
        String color,
        String etiqueta,
        boolean novedad
) {
}
