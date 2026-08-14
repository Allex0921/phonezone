export default function Footer() {
  return (
    <footer className="footer">
      <div className="contenedor footer-grid">
        <div className="footer-col">
          <h3>PhoneZone</h3>
          <p>
            Celulares y accesorios originales, con garantía y envío a todo el
            país.
          </p>
          <div className="footer-redes">
            <a href="#" aria-label="Facebook">
              📘
            </a>
            <a href="#" aria-label="Instagram">
              📷
            </a>
            <a href="#" aria-label="TikTok">
              🎵
            </a>
            <a href="#" aria-label="WhatsApp">
              💬
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Enlaces</h4>
          <ul>
            <li>Inicio</li>
            <li>Productos</li>
            <li>Ofertas</li>
            <li>Contacto</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Ayuda</h4>
          <ul>
            <li>Preguntas frecuentes</li>
            <li>Envíos y entregas</li>
            <li>Garantía</li>
            <li>Términos y condiciones</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contacto</h4>
          <p>📍 Lima, Perú</p>
          <p>📧 soporte@phonezone.com</p>
          <p>📞 +51 999 888 777</p>
          <p>⏰ Lunes a Sábado: 9:00 AM - 7:00 PM</p>
        </div>
      </div>

      <div className="footer-copy">
        <p>
          © {new Date().getFullYear()} PhoneZone. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
