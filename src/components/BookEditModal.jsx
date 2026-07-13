import { useState, useEffect } from "react";

/**
 * BookEditModal
 * Modal controlado para editar todos los campos de un libro existente.
 * Mantiene su propio estado de formulario (copia del libro a editar) y
 * lo valida antes de enviarlo al padre mediante onGuardar.
 * Se muestra/oculta mediante la prop `libro`: null = cerrado, objeto = abierto.
 */
function BookEditModal({ libro, onGuardar, onCerrar }) {
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    anio: "",
    genero: "",
    isbn: "",
  });
  const [errores, setErrores] = useState({});

  // Sincronizar el formulario cada vez que cambia el libro a editar
  useEffect(() => {
    if (libro) {
      setForm({
        titulo: libro.titulo || "",
        autor: libro.autor || "",
        anio: libro.anio !== "—" ? String(libro.anio) : "",
        genero: libro.genero || "",
        isbn: libro.isbn || "",
      });
      setErrores({});
    }
  }, [libro]);

  if (!libro) return null;

  function manejarCambio(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Limpiar error del campo al escribir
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
    if (form.anio && (isNaN(Number(form.anio)) || Number(form.anio) < 1000 || Number(form.anio) > new Date().getFullYear())) {
      nuevosErrores.anio = `El año debe ser un número entre 1000 y ${new Date().getFullYear()}.`;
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

    onGuardar({
      ...libro,
      titulo: form.titulo.trim(),
      autor: form.autor.trim(),
      anio: form.anio ? Number(form.anio) : "—",
      genero: form.genero.trim() || "Sin clasificar",
      isbn: form.isbn.trim(),
    });
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Editar libro">
      <div className="modal">
        <div className="modal__cabecera">
          <h2 className="modal__titulo">Editar libro</h2>
          <button type="button" className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>

        <form onSubmit={manejarEnvio} className="book-form" noValidate>
          <div className="book-form__grid">
            <div className="campo">
              <label htmlFor="edit-titulo">Título *</label>
              <input
                id="edit-titulo"
                name="titulo"
                type="text"
                value={form.titulo}
                onChange={manejarCambio}
                className={errores.titulo ? "campo__input--error" : ""}
              />
              {errores.titulo && <span className="campo__error">{errores.titulo}</span>}
            </div>

            <div className="campo">
              <label htmlFor="edit-autor">Autor *</label>
              <input
                id="edit-autor"
                name="autor"
                type="text"
                value={form.autor}
                onChange={manejarCambio}
                className={errores.autor ? "campo__input--error" : ""}
              />
              {errores.autor && <span className="campo__error">{errores.autor}</span>}
            </div>

            <div className="campo">
              <label htmlFor="edit-anio">Año</label>
              <input
                id="edit-anio"
                name="anio"
                type="number"
                value={form.anio}
                onChange={manejarCambio}
                className={errores.anio ? "campo__input--error" : ""}
              />
              {errores.anio && <span className="campo__error">{errores.anio}</span>}
            </div>

            <div className="campo">
              <label htmlFor="edit-genero">Género</label>
              <input
                id="edit-genero"
                name="genero"
                type="text"
                value={form.genero}
                onChange={manejarCambio}
              />
            </div>

            <div className="campo campo--ancho">
              <label htmlFor="edit-isbn">ISBN</label>
              <input
                id="edit-isbn"
                name="isbn"
                type="text"
                value={form.isbn}
                onChange={manejarCambio}
                className={errores.isbn ? "campo__input--error" : ""}
                placeholder="Ej: 978-0307474728"
              />
              {errores.isbn && <span className="campo__error">{errores.isbn}</span>}
            </div>
          </div>

          <div className="modal__acciones">
            <button type="button" className="btn btn--ghost" onClick={onCerrar}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primario">
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookEditModal;
