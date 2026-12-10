package com.kingdomjerseys.ecommerce.service;

import com.kingdomjerseys.ecommerce.dto.DetallePedidoResponse;
import com.kingdomjerseys.ecommerce.dto.EnvioRequest;
import com.kingdomjerseys.ecommerce.dto.PedidoRequest;
import com.kingdomjerseys.ecommerce.dto.PedidoResponse;
import com.kingdomjerseys.ecommerce.dto.PedidoResumenResponse;
import com.kingdomjerseys.ecommerce.exception.NegocioException;
import com.kingdomjerseys.ecommerce.exception.RecursoNoEncontradoException;
import com.kingdomjerseys.ecommerce.model.CarritoLinea;
import com.kingdomjerseys.ecommerce.model.Cliente;
import com.kingdomjerseys.ecommerce.model.DetallePedido;
import com.kingdomjerseys.ecommerce.model.Pedido;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class PedidoApiService {
    private final Map<String, List<Pedido>> pedidos = new ConcurrentHashMap<>();
    private final AtomicLong secuencia = new AtomicLong(1001);
    private final CarritoApiService carritoService;
    private final ClienteService clienteService;

    public PedidoApiService(CarritoApiService carritoService, ClienteService clienteService) {
        this.carritoService = carritoService;
        this.clienteService = clienteService;
    }

    public PedidoResponse crear(String correo, PedidoRequest req) {
        Cliente cliente = clienteService.buscar(correo);
        List<CarritoLinea> lineas = carritoService.copiaDeLineas(correo);
        if (lineas.isEmpty()) {
            throw new NegocioException("carrito", "Tu carrito está vacío");
        }

        EnvioRequest envio = req.envio();
        List<DetallePedido> detalles = new ArrayList<>();
        int total = 0;
        for (CarritoLinea l : lineas) {
            DetallePedido d = new DetallePedido(l.getProducto().getId(), l.getProducto().getNombre(),
                    l.getTalla(), l.getCantidad(), l.getProducto().getPrecio());
            detalles.add(d);
            total += d.subtotal();
        }

        Pedido pedido = new Pedido(
                secuencia.getAndIncrement(),
                correo,
                LocalDateTime.now(),
                "Pagado",
                envio.nombre().trim() + " " + envio.apellido().trim(),
                ClienteService.normalizar(envio.correo()),
                String.join(", ", envio.direccion().trim(), envio.ciudad().trim(), envio.estado().trim(),
                        envio.codigoPostal(), envio.pais().trim()),
                req.pago().tarjeta().substring(12),
                total,
                List.copyOf(detalles));

        pedidos.computeIfAbsent(correo, c -> new CopyOnWriteArrayList<>()).add(pedido);
        carritoService.vaciar(correo);

        if (envio.guardarDireccion()) {
            cliente.guardarDireccion(envio.direccion().trim(), envio.ciudad().trim(), envio.codigoPostal(),
                    envio.estado().trim(), envio.pais().trim());
        }
        return aRespuesta(pedido);
    }

    public List<PedidoResumenResponse> listar(String correo) {
        clienteService.buscar(correo);
        return pedidos.getOrDefault(correo, List.of()).stream()
                .sorted(Comparator.comparing(Pedido::fecha).reversed())
                .map(p -> new PedidoResumenResponse(p.id(), p.fecha(), p.estado(),
                        p.detalles().stream().mapToInt(DetallePedido::cantidad).sum(), p.total()))
                .toList();
    }

    public PedidoResponse obtener(String correo, Long id) {
        clienteService.buscar(correo);

        return pedidos.getOrDefault(correo, List.of()).stream()
                .filter(p -> p.id().equals(id))
                .findFirst()
                .map(PedidoApiService::aRespuesta)
                .orElseThrow(() -> new RecursoNoEncontradoException("El pedido no existe"));
    }

    private static PedidoResponse aRespuesta(Pedido p) {
        List<DetallePedidoResponse> detalles = p.detalles().stream()
                .map(d -> new DetallePedidoResponse(d.slug(), d.nombre(), d.talla(), d.cantidad(),
                        d.precioUnitario(), d.subtotal()))
                .toList();
        String tarjeta = "•••• " + p.tarjetaUltimos4();
        return new PedidoResponse(p.id(), p.fecha(), p.estado(), p.nombreCliente(), p.correo(),
                p.direccionEnvio(), tarjeta, p.total(), detalles);
    }
}
