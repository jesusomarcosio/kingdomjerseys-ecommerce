package com.kingdomjerseys.ecommerce.exception;

public class NegocioException extends RuntimeException {
    private final String campo;

    public NegocioException(String campo, String mensaje) {
        super(mensaje);
        this.campo = campo;
    }

    public String getCampo() { return campo; }
}
