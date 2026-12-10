package com.kingdomjerseys.ecommerce.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public record PedidoRequest(
        @NotNull(message = "Los datos de envío son obligatorios")
        @Valid
        EnvioRequest envio,

        @NotNull(message = "Los datos de pago son obligatorios")
        @Valid
        PagoRequest pago
) {
}
