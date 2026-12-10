package com.kingdomjerseys.ecommerce.service;

import com.kingdomjerseys.ecommerce.dto.ClienteResponse;
import com.kingdomjerseys.ecommerce.dto.DireccionRequest;
import com.kingdomjerseys.ecommerce.dto.LoginRequest;
import com.kingdomjerseys.ecommerce.dto.RegistroRequest;
import com.kingdomjerseys.ecommerce.dto.TokenResponse;
import com.kingdomjerseys.ecommerce.exception.AutenticacionException;
import com.kingdomjerseys.ecommerce.exception.ConflictoException;
import com.kingdomjerseys.ecommerce.exception.RecursoNoEncontradoException;
import com.kingdomjerseys.ecommerce.model.Cliente;
import com.kingdomjerseys.ecommerce.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class ClienteService {
    private final Map<String, Cliente> clientes = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1);
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public ClienteService(PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;

        Cliente demo = new Cliente(secuencia.getAndIncrement(), "Cliente Demo", "cliente@kingdomjerseys.com",
                passwordEncoder.encode("Cliente123"));
        demo.guardarDireccion("Blvd. Kino 123, Col. Centro", "Cd. Obregón", "85000", "Sonora", "México");
        clientes.put(demo.getCorreo(), demo);
    }

    public ClienteResponse registrar(RegistroRequest req) {
        String correo = normalizar(req.correo());
        Cliente nuevo = new Cliente(secuencia.getAndIncrement(), req.nombre().trim(), correo,
                passwordEncoder.encode(req.contrasenia()));

        if (clientes.putIfAbsent(correo, nuevo) != null) {
            throw new ConflictoException("Ya existe una cuenta con ese correo");
        }
        return aRespuesta(nuevo);
    }

    public TokenResponse login(LoginRequest req) {
        Cliente cliente = clientes.get(normalizar(req.correo()));
        if (cliente == null || !passwordEncoder.matches(req.contrasenia(), cliente.getContrasenia())) {
            throw new AutenticacionException("Correo o contraseña incorrectos");
        }
        return new TokenResponse(jwtService.generar(cliente.getCorreo()), "Bearer",
                jwtService.getExpiracionSegundos(), aRespuesta(cliente));
    }

    public ClienteResponse perfil(String correo) {
        return aRespuesta(buscar(correo));
    }

    public ClienteResponse guardarDireccion(String correo, DireccionRequest req) {
        Cliente cliente = buscar(correo);
        cliente.guardarDireccion(req.direccion().trim(), req.ciudad().trim(), req.codigoPostal(),
                req.estado().trim(), req.pais().trim());
        return aRespuesta(cliente);
    }

    public boolean existe(String correo) {
        return clientes.containsKey(correo);
    }

    public Cliente buscar(String correo) {
        Cliente cliente = clientes.get(correo);
        if (cliente == null) {
            throw new RecursoNoEncontradoException("El cliente no existe");
        }
        return cliente;
    }

    public static String normalizar(String correo) {
        return correo.trim().toLowerCase(Locale.ROOT);
    }

    public static ClienteResponse aRespuesta(Cliente c) {
        return new ClienteResponse(c.getId(), c.getNombre(), c.getCorreo(), c.getDireccion(),
                c.getCiudad(), c.getCodigoPostal(), c.getEstado(), c.getPais());
    }
}
