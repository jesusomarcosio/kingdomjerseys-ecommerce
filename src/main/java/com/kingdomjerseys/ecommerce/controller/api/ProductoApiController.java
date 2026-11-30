package com.kingdomjerseys.ecommerce.controller.api;

import com.kingdomjerseys.ecommerce.dto.ProductoResponse;
import com.kingdomjerseys.ecommerce.exception.RecursoNoEncontradoException;
import com.kingdomjerseys.ecommerce.model.Producto;
import com.kingdomjerseys.ecommerce.service.ProductoService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoApiController {
    private final ProductoService productoService;

    public ProductoApiController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @GetMapping
    public List<ProductoResponse> listar(
            @RequestParam(defaultValue = "todas") String categoria,
            @RequestParam(defaultValue = "") String buscar,
            @RequestParam(defaultValue = "false") boolean novedades) {
        return productoService.catalogo(categoria, buscar, novedades).stream()
                .map(ProductoApiController::aRespuesta)
                .toList();
    }

    @GetMapping("/{slug}")
    public ProductoResponse detalle(@PathVariable String slug) {
        return productoService.buscar(slug)
                .map(ProductoApiController::aRespuesta)
                .orElseThrow(() -> new RecursoNoEncontradoException("El producto no existe"));
    }

    private static ProductoResponse aRespuesta(Producto p) {
        return new ProductoResponse(p.getId(), p.getNombre(), p.getCategoria(),
                p.getDescripcion(), p.getPrecio(), p.getImagen(), p.getImagenDetalle(),
                p.getMaterial(), p.getAjuste(), p.getColor(), p.getEtiqueta(), p.isNovedad());
    }
}
