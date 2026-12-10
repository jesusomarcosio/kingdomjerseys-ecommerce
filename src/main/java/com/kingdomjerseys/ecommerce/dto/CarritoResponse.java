package com.kingdomjerseys.ecommerce.dto;

import java.util.List;

public record CarritoResponse(List<CarritoItemResponse> items, int totalArticulos, int subtotal) {
}
