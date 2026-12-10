package com.kingdomjerseys.ecommerce.dto;

import java.util.List;

public record ErrorDTO(int status, String error, String mensaje, List<String> detalles, String fecha) {
}
