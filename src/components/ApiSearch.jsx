import { useState } from "react";
import { buscarPorTitulo, buscarPorISBN } from "../services/openLibraryApi";

/**
 * ApiSearch
 * Componente de integración externa: conecta con Open Library API
 * para buscar libros por título o ISBN y agregarlos al catálogo local.
 * Maneja estados de carga, resultados vacíos y errores de red.
 */
function ApiSearch({ onAgregarDesdeApi }) {
  const [query, setQuery] = useState("");
  const [modo, setModo] = useState("titulo"); // "titulo" | "isbn"
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [agregados, setAgregados] = useState(new Set());

  async function manejarBusqueda(e) {
    e.preventDefault();

    if (!query.trim()) {
      setError("Ingresa un término de búsqueda.");
      return;
    }

    setCargando(true);
    setError("");
    setResultados([]);
    setAgregados(new Set());

    try {
      let datos;
      if (modo === "isbn") {
        const resultado = await buscarPorISBN(query.trim());
        datos = resultado ? [resultado] : [];
      } else {
        datos = await buscarPorTitulo(query.trim());
      }

      if (datos.length === 0) {
        setError("No se encontraron libros con ese criterio en Open Library.");
      } else {
        setResultados(datos);
      }
    } catch (err) {
      setError(
        "No se pudo conectar con Open Library. Verifica tu conexión a internet."
      );
      console.error("Error API Open Library:", err);
    } finally {
      setCargando(false);
    }
  }

  function manejarAgregar(libro) {
    onAgregarDesdeApi(libro);
    setAgregados((prev) => new Set([...prev, libro.isbn + libro.titulo]));
  }

  const clave = (libro) => libro.isbn + libro.titulo;

  return (
    <div className="api-search">
      <div className="api-search__cabecera">
        <h2 className="api-search__titulo">Buscar en Open Library</h2>
        <p className="api-search__desc">
          Encuentra libros en la base de datos mundial y agrégalos al catálogo con un clic.
        </p>
      </div>

      <form onSubmit={manejarBusqueda} className="api-search__form">
        <div className="api-search__modo">
          <label>
            <input
              type="radio"
              name="modo"
              value="titulo"
              checked={modo === "titulo"}
              onChange={() => setModo("titulo")}
            />
            {" "}Por título
          </label>
          <label>
            <input
              type="radio"
              name="modo"
              value="isbn"
              checked={modo === "isbn"}
              onChange={() => setModo("isbn")}
            />
            {" "}Por ISBN
          </label>
        </div>

        <div className="api-search__fila">
          <input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setError(""); }}
            placeholder={modo === "isbn" ? "Ej: 978-0307474728" : "Ej: Cien años de soledad"}
            className="api-search__input"
          />
          <button type="submit" className="btn btn--primario" disabled={cargando}>
            {cargando ? "Buscando…" : "Buscar"}
          </button>
        </div>
      </form>

      {error && (
        <p className="api-search__error" role="alert">{error}</p>
      )}

      {cargando && (
        <p className="api-search__cargando">Consultando Open Library…</p>
      )}

      {resultados.length > 0 && (
        <ul className="api-resultados">
          {resultados.map((libro) => (
            <li key={clave(libro)} className="api-resultado">
              <div className="api-resultado__info">
                <strong>{libro.titulo}</strong>
                <span>{libro.autor} · {libro.anio} · {libro.genero}</span>
                {libro.isbn && <code>{libro.isbn}</code>}
              </div>
              <button
                type="button"
                className={`btn ${agregados.has(clave(libro)) ? "btn--agregado" : "btn--acento"}`}
                onClick={() => manejarAgregar(libro)}
                disabled={agregados.has(clave(libro))}
              >
                {agregados.has(clave(libro)) ? "Agregado ✓" : "Agregar"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ApiSearch;
