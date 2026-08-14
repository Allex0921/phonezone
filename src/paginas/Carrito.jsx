export default function Carrito({ carrito, quitarDelCarrito, vaciarCarrito }) {
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

  return (
    <main className="contenedor seccion">
      <h2 className="titulo-seccion" style={{ textAlign: 'center' }}>Tu Carrito de Compras</h2>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', alignItems: 'start' }}>
        <div>
          {carrito.length === 0 ? (
            <div className="carrito-vacio">Aún no has agregado ningún producto.</div>
          ) : (
            carrito.map((item) => (
              <div className="item-carrito" key={item.id}>
                <div>
                  <h3>{item.icono} {item.nombre}</h3>
                  <small style={{ color: '#ff2b2b' }}>S/ {item.precio} x {item.cantidad}</small>
                </div>
                <button className="btn btn-outline" onClick={() => quitarDelCarrito(item.id)}>Eliminar</button>
              </div>
            ))
          )}
        </div>

        <div className="resumen-caja">
          <h4>Resumen de Compra</h4>
          <hr style={{ margin: '15px 0', borderColor: '#333' }} />
          <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <span>Total a pagar:</span>
            <strong style={{ color: '#ff2b2b' }}>S/ {total}</strong>
          </p>
          <button className="btn" style={{ width: '100%', marginBottom: '10px' }}
            onClick={() => alert('¡Procesando orden! Gracias por tu compra.')}>
            Finalizar Compra
          </button>
          <button className="btn btn-outline" style={{ width: '100%' }} onClick={vaciarCarrito}>
            Vaciar Carrito
          </button>
        </div>
      </div>
    </main>
  )
}
