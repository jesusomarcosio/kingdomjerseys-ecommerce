package com.kingdomjerseys.ecommerce.model;

public record DetallePedido(String slug, String nombre, String talla, int cantidad, int precioUnitario) {
    public int subtotal() {
        return precioUnitario * cantidad;
    }
}
