import { ofertas } from '../datos/productos.js'
import TarjetaProducto from '../components/TarjetaProducto.jsx'

export default function Ofertas({ agregarAlCarrito }) {
  return (
    <main className="contenedor seccion">
      <h2 className="titulo-seccion" style={{ textAlign: 'center' }}>Promociones de la Semana</h2>
      <p style={{ textAlign: 'center', color: '#bdbdbd', marginBottom: '30px' }}>
        Combos con descuento en los accesorios más pedidos.
      </p>

      <div className="grid">
        {ofertas.map((o) => (
          <TarjetaProducto key={o.id} producto={o} agregarAlCarrito={agregarAlCarrito} />
        ))}
      </div>
    </main>
  )
}
