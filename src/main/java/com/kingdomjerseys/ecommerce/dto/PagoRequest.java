package com.kingdomjerseys.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record PagoRequest(
        @NotBlank(message = "El número de tarjeta es obligatorio")
        @Pattern(regexp = "\\d{16}", message = "La tarjeta debe tener 16 dígitos sin espacios")
        String tarjeta,

        @NotBlank(message = "El titular es obligatorio")
        @Size(max = 100, message = "El titular no puede pasar de 100 caracteres")
        String titular,

        @NotBlank(message = "La fecha de vencimiento es obligatoria")
        @Pattern(regexp = "(0[1-9]|1[0-2])/\\d{2}", message = "El vencimiento debe tener formato MM/AA")
        String vence,

        @NotBlank(message = "El CVV es obligatorio")
        @Pattern(regexp = "\\d{3,4}", message = "El CVV debe tener 3 o 4 dígitos")
        String cvv
) {
}
