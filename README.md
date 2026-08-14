# RedHair Mobile — Tienda de Celulares y Accesorios

Proyecto SPA hecho con **React + JSX** (vistas), **CSS** (estilos) y **JavaScript** (lógica: manejo de eventos, estado del carrito, navegación).

## Cómo ejecutarlo

1. Instalar dependencias:
   ```
   npm install
   ```
2. Modo desarrollo:
   ```
   npm run dev
   ```
3. Generar versión final (carpeta `dist`):
   ```
   npm run build
   ```

## Estructura

```
src/
  components/   -> Navbar, Footer, TarjetaProducto (reutilizable)
  paginas/      -> Inicio, Productos, Ofertas, Contacto, Carrito
  datos/        -> lista de productos y ofertas
  App.jsx       -> maneja la navegación y el estado del carrito
```

## Notas

- No se usa Bootstrap: el estilo negro/rojo está hecho con CSS propio (`src/index.css`), más simple de mantener y editar.
- La navegación entre páginas es un `useState` en `App.jsx` (no se usó react-router, para mantenerlo simple).
- El carrito vive en el estado de `App.jsx` y se pasa a las páginas que lo necesitan.
