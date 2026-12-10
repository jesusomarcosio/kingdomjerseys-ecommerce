package com.kingdomjerseys.ecommerce.dto;

public record TokenResponse(String token, String tipo, long expiraEnSegundos, ClienteResponse cliente) {
}
