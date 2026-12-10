package com.kingdomjerseys.ecommerce.model;

public class CarritoLinea {
    private final Long id;
    private final Producto producto;
    private final String talla;
    private int cantidad;

    public CarritoLinea(Long id, Producto producto, String talla, int cantidad) {
        this.id = id;
        this.producto = producto;
        this.talla = talla;
        this.cantidad = cantidad;
    }

    public Long getId() { return id; }
    public Producto getProducto() { return producto; }
    public String getTalla() { return talla; }
    public int getCantidad() { return cantidad; }
    public void setCantidad(int cantidad) { this.cantidad = cantidad; }
    public int getTotal() { return producto.getPrecio() * cantidad; }
}
