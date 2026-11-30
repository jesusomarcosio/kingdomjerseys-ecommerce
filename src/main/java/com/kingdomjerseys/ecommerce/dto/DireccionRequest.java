package com.kingdomjerseys.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record DireccionRequest(
        @NotBlank(message = "La dirección es obligatoria")
        @Size(max = 200, message = "La dirección no puede pasar de 200 caracteres")
        String direccion,

        @NotBlank(message = "La ciudad es obligatoria")
        @Size(max = 100, message = "La ciudad no puede pasar de 100 caracteres")
        String ciudad,

        @NotBlank(message = "El código postal es obligatorio")
        @Pattern(regexp = "\\d{5}", message = "El código postal debe tener 5 dígitos")
        String codigoPostal,

        @NotBlank(message = "El estado es obligatorio")
        @Size(max = 100, message = "El estado no puede pasar de 100 caracteres")
        String estado,

        @NotBlank(message = "El país es obligatorio")
        @Size(max = 60, message = "El país no puede pasar de 60 caracteres")
        String pais
) {
}
