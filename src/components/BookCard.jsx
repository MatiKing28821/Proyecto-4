/**
 * BookCard
 * Recibe un libro y funciones por props (comunicación hijo → padre).
 * Ahora incluye botón de editar (onEditar) para la Evaluación 4.
 */
function BookCard({ libro, onToggleDisponible, onEliminar, onEditar }) {
  const numeroCatalogo = String(libro.id).padStart(3, "0");

  return (
    <article className="book-card">
      <div className="book-card__top">
        <span className="book-card__catalogo">N.º {numeroCatalogo}</span>
        <span
          className={`stamp ${
            libro.disponible ? "stamp--disponible" : "stamp--prestado"
          }`}
        >
          {libro.disponible ? "Disponible" : "Prestado"}
        </span>
      </div>

      <h3 className="book-card__titulo">{libro.titulo}</h3>
      <p className="book-card__autor">{libro.autor}</p>

      <dl className="book-card__detalles">
        <div>
          <dt>Año</dt>
          <dd>{libro.anio}</dd>
        </div>
        <div>
          <dt>Género</dt>
          <dd>{libro.genero}</dd>
        </div>
        <div className="book-card__isbn">
          <dt>ISBN</dt>
          <dd>{libro.isbn || "—"}</dd>
        </div>
      </dl>

      <div className="book-card__acciones">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => onToggleDisponible(libro.id)}
        >
          {libro.disponible ? "Marcar como prestado" : "Marcar como devuelto"}
        </button>
        <button
          type="button"
          className="btn btn--editar"
          onClick={() => onEditar(libro)}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn btn--peligro"
          onClick={() => onEliminar(libro.id)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default BookCard;
