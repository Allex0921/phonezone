import { productos } from '../datos/productos.js'
import TarjetaProducto from '../components/TarjetaProducto.jsx'

export default function Productos({ agregarAlCarrito }) {
  const categorias = [...new Set(productos.map((p) => p.categoria))]

  return (
    <main className="contenedor seccion">
      <h2 className="titulo-seccion">Catálogo Completo</h2>

      {categorias.map((categoria) => (
        <div key={categoria}>
          <h3 className="titulo-categoria">{categoria}</h3>
          <div className="grid">
            {productos
              .filter((p) => p.categoria === categoria)
              .map((p) => (
                <TarjetaProducto key={p.id} producto={p} agregarAlCarrito={agregarAlCarrito} />
              ))}
          </div>
        </div>
      ))}
    </main>
  )
}
