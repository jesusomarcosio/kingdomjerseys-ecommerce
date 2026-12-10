package com.kingdomjerseys.ecommerce.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record EnvioRequest(
        @NotBlank(message = "El correo de contacto es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        String correo,

        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 50, message = "El nombre no puede pasar de 50 caracteres")
        String nombre,

        @NotBlank(message = "El apellido es obligatorio")
        @Size(max = 50, message = "El apellido no puede pasar de 50 caracteres")
        String apellido,

        @NotBlank(message = "La dirección es obligatoria")
        @Size(max = 120, message = "La dirección no puede pasar de 120 caracteres")
        String direccion,

        @NotBlank(message = "La ciudad es obligatoria")
        @Size(max = 50, message = "La ciudad no puede pasar de 50 caracteres")
        String ciudad,

        @NotBlank(message = "El código postal es obligatorio")
        @Pattern(regexp = "\\d{5}", message = "El código postal debe tener 5 dígitos")
        String codigoPostal,

        @NotBlank(message = "El estado es obligatorio")
        @Size(max = 50, message = "El estado no puede pasar de 50 caracteres")
        String estado,

        @NotBlank(message = "El país es obligatorio")
        @Size(max = 30, message = "El país no puede pasar de 30 caracteres")
        String pais,

        @Size(max = 200, message = "La nota no puede pasar de 200 caracteres")
        String nota,

        boolean guardarDireccion
) {
}
