import { useState } from "react";

const FORM_VACIO = {
  titulo: "",
  autor: "",
  anio: "",
  genero: "",
  isbn: "",
};

/**
 * BookForm
 * Mantiene su propio estado de formulario con useState (Hook de React).
 * Al enviar, valida campos obligatorios y delega la creación del libro
 * al componente padre mediante la función recibida por props (onAgregarLibro).
 */
function BookForm({ onAgregarLibro }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [error, setError] = useState("");

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setForm((formAnterior) => ({ ...formAnterior, [name]: value }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();

    if (!form.titulo.trim() || !form.autor.trim()) {
      setError("Título y autor son obligatorios.");
      return;
    }

    onAgregarLibro({
      titulo: form.titulo.trim(),
      autor: form.autor.trim(),
      anio: form.anio ? Number(form.anio) : "—",
      genero: form.genero.trim() || "Sin clasificar",
      isbn: form.isbn.trim(),
      disponible: true,
    });

    setForm(FORM_VACIO);
    setError("");
  }

  return (
    <form className="book-form" onSubmit={manejarEnvio}>
      <h2 className="book-form__titulo">Agregar libro al catálogo</h2>

      <div className="book-form__grid">
        <div className="campo">
          <label htmlFor="titulo">Título *</label>
          <input
            id="titulo"
            name="titulo"
            type="text"
            value={form.titulo}
            onChange={manejarCambio}
          />
        </div>

        <div className="campo">
          <label htmlFor="autor">Autor *</label>
          <input
            id="autor"
            name="autor"
            type="text"
            value={form.autor}
            onChange={manejarCambio}
          />
        </div>

        <div className="campo">
          <label htmlFor="anio">Año</label>
          <input
            id="anio"
            name="anio"
            type="number"
            value={form.anio}
            onChange={manejarCambio}
          />
        </div>

        <div className="campo">
          <label htmlFor="genero">Género</label>
          <input
            id="genero"
            name="genero"
            type="text"
            value={form.genero}
            onChange={manejarCambio}
          />
        </div>

        <div className="campo campo--ancho">
          <label htmlFor="isbn">ISBN</label>
          <input
            id="isbn"
            name="isbn"
            type="text"
            value={form.isbn}
            onChange={manejarCambio}
            placeholder="Útil para futura búsqueda en API externa"
          />
        </div>
      </div>

      {error && <p className="book-form__error">{error}</p>}

      <button type="submit" className="btn btn--primario">
        Agregar al catálogo
      </button>
    </form>
  );
}

export default BookForm;
