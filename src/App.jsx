import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './paginas/Inicio.jsx'
import Productos from './paginas/Productos.jsx'
import Ofertas from './paginas/Ofertas.jsx'
import Contacto from './paginas/Contacto.jsx'
import Carrito from './paginas/Carrito.jsx'

export default function App() {
  const [pagina, setPagina] = useState('inicio')
  const [carrito, setCarrito] = useState([])

  const agregarAlCarrito = (producto) => {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id)
      if (existe) {
        return actual.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      }
      return [...actual, { ...producto, cantidad: 1 }]
    })
  }

  const quitarDelCarrito = (id) => {
    setCarrito((actual) => actual.filter((item) => item.id !== id))
  }

  const vaciarCarrito = () => setCarrito([])

  const totalCarrito = carrito.reduce((suma, item) => suma + item.cantidad, 0)

  const paginas = {
    inicio: <Inicio irA={setPagina} agregarAlCarrito={agregarAlCarrito} />,
    productos: <Productos agregarAlCarrito={agregarAlCarrito} />,
    ofertas: <Ofertas agregarAlCarrito={agregarAlCarrito} />,
    contacto: <Contacto />,
    carrito: <Carrito carrito={carrito} quitarDelCarrito={quitarDelCarrito} vaciarCarrito={vaciarCarrito} />,
  }

  return (
    <>
      <Navbar pagina={pagina} irA={setPagina} totalCarrito={totalCarrito} />
      {paginas[pagina]}
      <Footer />
    </>
  )
}
