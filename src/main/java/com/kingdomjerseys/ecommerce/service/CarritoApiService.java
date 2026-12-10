package com.kingdomjerseys.ecommerce.service;

import com.kingdomjerseys.ecommerce.dto.CantidadRequest;
import com.kingdomjerseys.ecommerce.dto.CarritoItemRequest;
import com.kingdomjerseys.ecommerce.dto.CarritoItemResponse;
import com.kingdomjerseys.ecommerce.dto.CarritoResponse;
import com.kingdomjerseys.ecommerce.exception.ConflictoException;
import com.kingdomjerseys.ecommerce.exception.RecursoNoEncontradoException;
import com.kingdomjerseys.ecommerce.model.CarritoLinea;
import com.kingdomjerseys.ecommerce.model.Producto;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class CarritoApiService {
    private static final String TALLA_POR_DEFECTO = "M";

    private final Map<String, List<CarritoLinea>> carritos = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1);
    private final ProductoService productoService;
    private final ClienteService clienteService;

    public CarritoApiService(ProductoService productoService, ClienteService clienteService) {
        this.productoService = productoService;
        this.clienteService = clienteService;
    }

    public CarritoResponse obtener(String correo) {
        clienteService.buscar(correo);
        synchronized (lineas(correo)) {
            return armar(lineas(correo));
        }
    }

    public CarritoResponse agregar(String correo, CarritoItemRequest req) {
        clienteService.buscar(correo);
        Producto producto = productoService.buscar(req.slug())
                .orElseThrow(() -> new RecursoNoEncontradoException("El producto no existe"));
        String talla = req.talla() == null ? TALLA_POR_DEFECTO : req.talla();

        List<CarritoLinea> lineas = lineas(correo);
        synchronized (lineas) {
            CarritoLinea existente = lineas.stream()
                    .filter(l -> l.getProducto().getId().equals(producto.getId()) && l.getTalla().equals(talla))
                    .findFirst().orElse(null);
            int nueva = (existente == null ? 0 : existente.getCantidad()) + req.cantidad();
            validarMaximo(nueva);
            if (existente == null) {
                lineas.add(new CarritoLinea(secuencia.getAndIncrement(), producto, talla, nueva));
            } else {
                existente.setCantidad(nueva);
            }
            return armar(lineas);
        }
    }

    public CarritoResponse cambiarCantidad(String correo, Long itemId, CantidadRequest req) {
        clienteService.buscar(correo);
        List<CarritoLinea> lineas = lineas(correo);
        synchronized (lineas) {
            buscarLinea(lineas, itemId).setCantidad(req.cantidad());
            return armar(lineas);
        }
    }

    public void remover(String correo, Long itemId) {
        clienteService.buscar(correo);
        List<CarritoLinea> lineas = lineas(correo);
        synchronized (lineas) {
            lineas.remove(buscarLinea(lineas, itemId));
        }
    }

    public List<CarritoLinea> copiaDeLineas(String correo) {
        List<CarritoLinea> lineas = lineas(correo);
        synchronized (lineas) {
            return new ArrayList<>(lineas);
        }
    }

    public void vaciar(String correo) {
        List<CarritoLinea> lineas = lineas(correo);
        synchronized (lineas) {
            lineas.clear();
        }
    }

    private List<CarritoLinea> lineas(String correo) {
        return carritos.computeIfAbsent(correo, c -> new ArrayList<>());
    }

    private CarritoLinea buscarLinea(List<CarritoLinea> lineas, Long itemId) {
        return lineas.stream().filter(l -> l.getId().equals(itemId)).findFirst()
                .orElseThrow(() -> new RecursoNoEncontradoException("Ese artículo no está en tu carrito"));
    }

    private void validarMaximo(int cantidad) {
        if (cantidad > CarritoService.CANTIDAD_MAXIMA) {
            throw new ConflictoException("Máximo " + CarritoService.CANTIDAD_MAXIMA + " piezas por producto");
        }
    }

    private CarritoResponse armar(List<CarritoLinea> lineas) {
        List<CarritoItemResponse> items = lineas.stream()
                .map(l -> new CarritoItemResponse(l.getId(), l.getProducto().getId(), l.getProducto().getNombre(),
                        l.getProducto().getImagen(), l.getTalla(), l.getProducto().getPrecio(),
                        l.getCantidad(), l.getTotal()))
                .toList();
        int piezas = lineas.stream().mapToInt(CarritoLinea::getCantidad).sum();
        int subtotal = lineas.stream().mapToInt(CarritoLinea::getTotal).sum();
        return new CarritoResponse(items, piezas, subtotal);
    }
}
