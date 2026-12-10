# KingdomJerseys

Tienda en línea de jerseys de fútbol. Backend con API REST y JWT, frontend en HTML, CSS y JavaScript que consume la API con Fetch.

## Tecnologías
- Backend: Java 21, Spring Boot, Spring Security, JWT, Maven
- Frontend: HTML, CSS y JavaScript (DOM, BOM, Fetch API, async/await)
- Pruebas: Postman

## Requisitos
- Java 21
- Python 3 (o Node.js, o la extensión Live Server de VS Code) para servir el frontend
- Postman (opcional, para probar la API)

## Configuración
No necesitas configurar nada. Los datos se guardan en memoria y se reinician al apagar la app.

## Cómo correr el backend
1. Abre el proyecto en IntelliJ.
2. Ejecuta `EcommerceApplication`.
3. La API queda en http://localhost:8080/api
4. Las páginas con Thymeleaf del avance anterior siguen en http://localhost:8080

## Cómo correr el frontend
1. Con el backend encendido, abre una terminal en la carpeta `frontend`.
2. Ejecuta `python -m http.server 5500` (o `npx serve -l 5500`).
3. Entra a http://localhost:5500

El frontend solo habla con el backend por HTTP. La dirección de la API se cambia en `frontend/js/config.js`.

## Credenciales de prueba
- Correo: `cliente@kingdomjerseys.com`
- Contraseña: `Cliente123`

## Probar la API con Postman
1. Importa los archivos de la carpeta `postman/`.
2. Elige el environment **KingdomJerseys - Local**.
3. Ejecuta **1. Autenticación → Login** (guarda el token solo).
4. Ejecuta el resto de las peticiones.

## Estructura
- `src/main/java/.../controller/api`: endpoints REST
- `src/main/java/.../service`, `model`, `dto`, `exception`, `security`, `config`: capas del backend
- `frontend/`: tienda en HTML, CSS y JavaScript
  - `js/api.js`: cliente Fetch con el token JWT
  - `js/sesion.js`: sesión del usuario en el navegador
  - `js/layout.js`: cabecera y pie reutilizables
  - `js/*.js`: un script por página
- `postman/`: colección y environment
