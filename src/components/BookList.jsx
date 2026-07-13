import BookCard from "./BookCard";

function BookList({ libros, onToggleDisponible, onEliminar, onEditar }) {
  if (libros.length === 0) {
    return (
      <p className="lista-vacia">
        No se encontraron libros con ese criterio de búsqueda.
      </p>
    );
  }

  return (
    <div className="book-list">
      {libros.map((libro) => (
        <BookCard
          key={libro.id}
          libro={libro}
          onToggleDisponible={onToggleDisponible}
          onEliminar={onEliminar}
          onEditar={onEditar}
        />
      ))}
    </div>
  );
}

export default BookList;
