package com.kingdomjerseys.ecommerce.dto;

public record ClienteResponse(
        Long id,
        String nombre,
        String correo,
        String direccion,
        String ciudad,
        String codigoPostal,
        String estado,
        String pais
) {
}
