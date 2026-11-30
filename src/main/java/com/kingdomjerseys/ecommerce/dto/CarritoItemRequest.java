package com.kingdomjerseys.ecommerce.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CarritoItemRequest(
        @NotBlank(message = "El producto es obligatorio")
        String slug,

        @Pattern(regexp = "S|M|L|XL|XXL", message = "La talla debe ser S, M, L, XL o XXL")
        String talla,

        @Min(value = 1, message = "La cantidad mínima es 1")
        @Max(value = 10, message = "La cantidad máxima es 10")
        int cantidad
) {
}
