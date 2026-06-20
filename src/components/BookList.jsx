import BookCard from "./BookCard";

/**
 * BookList
 * Componente de organización: recibe el arreglo ya filtrado desde App.jsx
 * y se encarga únicamente de recorrerlo y delegar el render a BookCard.
 */
function BookList({ libros, onToggleDisponible, onEliminar }) {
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
        />
      ))}
    </div>
  );
}

export default BookList;
