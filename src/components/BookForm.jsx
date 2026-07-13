import { useState } from "react";

const FORM_VACIO = {
  titulo: "",
  autor: "",
  anio: "",
  genero: "",
  isbn: "",
};

/**
 * BookForm — Evaluación 4
 * Formulario controlado con validaciones completas por campo.
 * Muestra un error específico bajo cada input inválido en lugar
 * de un mensaje genérico al final del formulario.
 */
function BookForm({ onAgregarLibro }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});

  function manejarCambio(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: "" }));
  }

  function validar() {
    const nuevosErrores = {};
    if (!form.titulo.trim()) {
      nuevosErrores.titulo = "El título es obligatorio.";
    }
    if (!form.autor.trim()) {
      nuevosErrores.autor = "El autor es obligatorio.";
    }
    if (form.anio) {
      const anioNum = Number(form.anio);
      if (isNaN(anioNum) || anioNum < 1000 || anioNum > new Date().getFullYear()) {
        nuevosErrores.anio = `Año inválido (1000–${new Date().getFullYear()}).`;
      }
    }
    if (form.isbn && !/^[\d\-X]{10,17}$/.test(form.isbn.replace(/\s/g, ""))) {
      nuevosErrores.isbn = "ISBN inválido (10 o 13 dígitos).";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  function manejarEnvio(e) {
    e.preventDefault();
    if (!validar()) return;

    onAgregarLibro({
      titulo: form.titulo.trim(),
      autor: form.autor.trim(),
      anio: form.anio ? Number(form.anio) : "—",
      genero: form.genero.trim() || "Sin clasificar",
      isbn: form.isbn.trim(),
      disponible: true,
    });

    setForm(FORM_VACIO);
    setErrores({});
  }

  return (
    <form className="book-form" onSubmit={manejarEnvio} noValidate>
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
            className={errores.titulo ? "campo__input--error" : ""}
          />
          {errores.titulo && <span className="campo__error">{errores.titulo}</span>}
        </div>

        <div className="campo">
          <label htmlFor="autor">Autor *</label>
          <input
            id="autor"
            name="autor"
            type="text"
            value={form.autor}
            onChange={manejarCambio}
            className={errores.autor ? "campo__input--error" : ""}
          />
          {errores.autor && <span className="campo__error">{errores.autor}</span>}
        </div>

        <div className="campo">
          <label htmlFor="anio">Año</label>
          <input
            id="anio"
            name="anio"
            type="number"
            value={form.anio}
            onChange={manejarCambio}
            className={errores.anio ? "campo__input--error" : ""}
          />
          {errores.anio && <span className="campo__error">{errores.anio}</span>}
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
            className={errores.isbn ? "campo__input--error" : ""}
            placeholder="Opcional, para futura API"
          />
          {errores.isbn && <span className="campo__error">{errores.isbn}</span>}
        </div>
      </div>

      <button type="submit" className="btn btn--primario">
        Agregar al catálogo
      </button>
    </form>
  );
}

export default BookForm;
