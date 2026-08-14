export default function TarjetaProducto({ producto, agregarAlCarrito }) {
  return (
    <div className="tarjeta">
      {producto.descuento && <span className="badge-descuento">-{producto.descuento}%</span>}

      <div className="tarjeta-imagen">
        {producto.imagen ? (
          <img src={producto.imagen} alt={producto.nombre} />
        ) : (
          <span className="tarjeta-icono">{producto.icono}</span>
        )}
      </div>
      <h3>{producto.nombre}</h3>
      {producto.descripcion && <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '10px' }}>{producto.descripcion}</p>}

      <p className="precio">
        {producto.precioAntes && <span className="precio-antes">S/ {producto.precioAntes}</span>}
        S/ {producto.precio}
      </p>

      <button className="btn btn-outline" onClick={() => agregarAlCarrito(producto)}>
        Añadir al carrito
      </button>
    </div>
  )
}
