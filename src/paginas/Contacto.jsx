import { useState } from "react";

const vacio = { nombre: "", email: "", asunto: "", mensaje: "" };

export default function Contacto() {
  const [datos, setDatos] = useState(vacio);

  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const enviar = (e) => {
    e.preventDefault();
    alert(`¡Gracias ${datos.nombre}! Tu mensaje fue enviado.`);
    setDatos(vacio);
  };

  return (
    <main className="contenedor seccion">
      <h2 className="titulo-seccion" style={{ textAlign: "center" }}>
        Ponte en Contacto
      </h2>
      <p
        style={{ textAlign: "center", color: "#bdbdbd", marginBottom: "30px" }}
      >
        ¿Dudas sobre un equipo o tu pedido? Escríbenos.
      </p>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <form className="form-caja" onSubmit={enviar}>
          <div className="campo">
            <label>Nombre completo</label>
            <input
              name="nombre"
              value={datos.nombre}
              onChange={cambiar}
              required
            />
          </div>
          <div className="campo">
            <label>Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={datos.email}
              onChange={cambiar}
              required
            />
          </div>
          <div className="campo">
            <label>Asunto</label>
            <input
              name="asunto"
              value={datos.asunto}
              onChange={cambiar}
              required
            />
          </div>
          <div className="campo">
            <label>Mensaje</label>
            <textarea
              name="mensaje"
              rows="4"
              value={datos.mensaje}
              onChange={cambiar}
              required
            />
          </div>
          <button className="btn" style={{ width: "100%" }}>
            Enviar Mensaje
          </button>
        </form>

        <div className="contacto-info">
          <h4>📍 Ubicación</h4>
          <p>Lima, Perú</p>
          <h4>📧 Correo</h4>
          <p>soporte@phonezone.com</p>
          <h4>📞 Teléfono / WhatsApp</h4>
          <p>+51 999 888 777</p>
          <h4>⏰ Horario</h4>
          <p>Lunes a Sábado: 9:00 AM - 7:00 PM</p>
        </div>
      </div>
    </main>
  );
}
