import { productos } from '../datos/productos.js'
import TarjetaProducto from '../components/TarjetaProducto.jsx'

export default function Inicio({ irA, agregarAlCarrito }) {
  const destacados = productos.slice(0, 3)

  return (
    <>
      <section className="banner">
        <div className="banner-fondo" aria-hidden="true"></div>
        <div className="contenedor banner-contenido">
          <div className="banner-texto">
            <span className="banner-etiqueta">Envíos a todo el país</span>
            <h1>Celulares y Accesorios</h1>
            <p>Los mejores equipos y accesorios al mejor precio.</p>
            <div className="banner-botones">
              <button className="btn" onClick={() => irA('productos')}>Ver Productos</button>
              <button className="btn btn-outline" onClick={() => irA('ofertas')}>Ver Ofertas</button>
            </div>
          </div>
          <div className="banner-imagen">
            <img src="/imagenes/banner-hero.svg" alt="Celular con accesorios en oferta" />
          </div>
        </div>
      </section>

      <section className="contenedor seccion">
        <h2 className="titulo-seccion">Productos Destacados</h2>
        <div className="grid">
          {destacados.map((p) => (
            <TarjetaProducto key={p.id} producto={p} agregarAlCarrito={agregarAlCarrito} />
          ))}
        </div>
      </section>
    </>
  )
}
