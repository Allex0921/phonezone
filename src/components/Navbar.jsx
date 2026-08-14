import { useState } from "react";

const paginas = [
  { id: "inicio", texto: "Inicio" },
  { id: "productos", texto: "Productos" },
  { id: "ofertas", texto: "Ofertas" },
  { id: "contacto", texto: "Contacto" },
];

export default function Navbar({ pagina, irA, totalCarrito }) {
  const [abierto, setAbierto] = useState(false);

  const irYcerrar = (id) => {
    irA(id);
    setAbierto(false);
  };

  return (
    <header className="navbar">
      <div className="contenedor">
        <a className="logo" href="#" onClick={() => irYcerrar("inicio")}>
          PhoneZone
        </a>

        <button
          className="menu-toggle"
          onClick={() => setAbierto(!abierto)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <ul className={`menu ${abierto ? "abierto" : ""}`}>
          {paginas.map((p) => (
            <li key={p.id}>
              <button
                className={pagina === p.id ? "activo" : ""}
                onClick={() => irYcerrar(p.id)}
              >
                {p.texto}
              </button>
            </li>
          ))}
          <li>
            <button
              className={pagina === "carrito" ? "activo" : ""}
              onClick={() => irYcerrar("carrito")}
            >
              🛒 Carrito ({totalCarrito})
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
