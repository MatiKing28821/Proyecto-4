/**
 * Header
 * Componente presentacional puro: no maneja estado propio,
 * solo recibe datos vía props y los muestra (separación lógica de la interfaz).
 */
function Header({ totalLibros, totalDisponibles }) {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__mark" aria-hidden="true">
          📖
        </span>
        <div>
          <h1 className="header__title">MisLibros</h1>
          <p className="header__subtitle">Biblioteca Comunitaria Las Encinas</p>
        </div>
      </div>

      <dl className="header__stats">
        <div className="header__stat">
          <dt>Catalogados</dt>
          <dd>{totalLibros}</dd>
        </div>
        <div className="header__stat header__stat--accent">
          <dt>Disponibles</dt>
          <dd>{totalDisponibles}</dd>
        </div>
      </dl>
    </header>
  );
}

export default Header;
