package com.kingdomjerseys.ecommerce.config;

import com.kingdomjerseys.ecommerce.security.JwtFilter;
import com.kingdomjerseys.ecommerce.security.JwtService;
import com.kingdomjerseys.ecommerce.service.ClienteService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import java.io.IOException;
import java.time.LocalDateTime;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }

    @Bean
    @Order(1)
    public SecurityFilterChain apiChain(HttpSecurity http, JwtService jwtService,
                                        ClienteService clienteService) throws Exception {
        http
                .securityMatcher("/api/**")
                .csrf(csrf -> csrf.disable())
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/api/clientes", "/api/auth/login").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/productos", "/api/productos/*").permitAll()
                        .anyRequest().authenticated())
                .addFilterBefore(new JwtFilter(jwtService, clienteService),
                        UsernamePasswordAuthenticationFilter.class)
                .exceptionHandling(e -> e
                        .authenticationEntryPoint((req, res, ex) -> escribirError(res, 401, "Unauthorized",
                                "Falta el token o es inválido. Inicia sesión en POST /api/auth/login"))
                        .accessDeniedHandler((req, res, ex) -> escribirError(res, 403, "Forbidden",
                                "No tienes permiso para este recurso")));
        return http.build();
    }

    @Bean
    @Order(2)
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/", "/index", "/index.html").permitAll()
                        .requestMatchers("/novedades", "/novedades.html").permitAll()
                        .requestMatchers("/iniciar-sesion", "/iniciar-sesion.html", "/registro", "/registro.html").permitAll()
                        .requestMatchers("/crear-cuenta", "/autenticacion", "/cerrar-sesion").permitAll()
                        .requestMatchers("/error", "/error.html", "/ayuda", "/historia", "/cuenta").permitAll()
                        .requestMatchers("/static/**", "/css/**", "/js/**", "/imgs/**", "/images/**").permitAll()
                        .requestMatchers("/producto", "/producto/**", "/carrito", "/carrito/**", "/datos", "/envio", "/pago", "/pago-confirmado").permitAll()
                        .anyRequest().authenticated()
                );
        return http.build();
    }

    private static void escribirError(HttpServletResponse res, int status, String error, String mensaje)
            throws IOException {
        res.setStatus(status);
        res.setContentType(MediaType.APPLICATION_JSON_VALUE);
        res.setCharacterEncoding("UTF-8");
        res.getWriter().write("{\"status\":" + status + ",\"error\":\"" + error + "\",\"mensaje\":\""
                + mensaje + "\",\"detalles\":[],\"fecha\":\"" + LocalDateTime.now() + "\"}");
    }
}
