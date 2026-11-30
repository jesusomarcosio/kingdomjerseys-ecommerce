package com.kingdomjerseys.ecommerce.model;

public class Cliente {
    private final Long id;
    private final String nombre;
    private final String correo;
    private final String contrasenia;

    private String direccion;
    private String ciudad;
    private String codigoPostal;
    private String estado;
    private String pais;

    public Cliente(Long id, String nombre, String correo, String contrasenia) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.contrasenia = contrasenia;
    }

    public Long getId() { return id; }
    public String getNombre() { return nombre; }
    public String getCorreo() { return correo; }
    public String getContrasenia() { return contrasenia; }
    public String getDireccion() { return direccion; }
    public String getCiudad() { return ciudad; }
    public String getCodigoPostal() { return codigoPostal; }
    public String getEstado() { return estado; }
    public String getPais() { return pais; }

    public void guardarDireccion(String direccion, String ciudad, String codigoPostal, String estado, String pais) {
        this.direccion = direccion;
        this.ciudad = ciudad;
        this.codigoPostal = codigoPostal;
        this.estado = estado;
        this.pais = pais;
    }
}
