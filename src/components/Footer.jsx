function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        Biblioteca Comunitaria Las Encinas · Proyecto académico {anioActual}
      </p>
      <p className="footer__nota">
        Catálogo construido con React + Vite — base para futura integración
        con fuentes de datos externas.
      </p>
    </footer>
  );
}

export default Footer;
