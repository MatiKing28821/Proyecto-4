import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookEditModal from "./components/BookEditModal";
import FilterBar from "./components/FilterBar";
import ApiSearch from "./components/ApiSearch";
import Footer from "./components/Footer";
import librosIniciales from "./data/librosIniciales";
import "./App.css";

/**
 * App — Evaluación 4
 * Estado central de la aplicación. Incorpora respecto a la Evaluación 3:
 * - Edición completa de libros (modal)
 * - Filtros por disponibilidad y género
 * - Integración con Open Library API (ApiSearch)
 * - Pestaña para alternar entre catálogo y búsqueda externa
 * - Manejo de errores en persistencia localStorage
 */
function App() {
  const [libros, setLibros] = useState(() => {
    try {
      const guardados = window.localStorage.getItem("mislibros-catalogo");
      return guardados ? JSON.parse(guardados) : librosIniciales;
    } catch {
      return librosIniciales;
    }
  });

  const [busqueda, setBusqueda] = useState("");
  const [filtroDisponible, setFiltroDisponible] = useState("todos");
  const [filtroGenero, setFiltroGenero] = useState("");
  const [libroEditando, setLibroEditando] = useState(null);
  const [errorStorage, setErrorStorage] = useState("");
  const [pestana, setPestana] = useState("catalogo"); // "catalogo" | "api"

  // Persistencia en localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem("mislibros-catalogo", JSON.stringify(libros));
      setErrorStorage("");
    } catch {
      setErrorStorage("No se pudo guardar el catálogo localmente. El almacenamiento podría estar lleno.");
    }
  }, [libros]);

  // ── CRUD ──────────────────────────────────────────────────
  function agregarLibro(nuevoLibro) {
    setLibros((prev) => [...prev, { ...nuevoLibro, id: Date.now() }]);
  }

  function eliminarLibro(id) {
    if (!window.confirm("¿Seguro que quieres eliminar este libro del catálogo?")) return;
    setLibros((prev) => prev.filter((l) => l.id !== id));
  }

  function alternarDisponibilidad(id) {
    setLibros((prev) =>
      prev.map((l) => (l.id === id ? { ...l, disponible: !l.disponible } : l))
    );
  }

  function guardarEdicion(libroEditado) {
    setLibros((prev) =>
      prev.map((l) => (l.id === libroEditado.id ? libroEditado : l))
    );
    setLibroEditando(null);
  }

  // ── Filtros ───────────────────────────────────────────────
  const generos = [...new Set(libros.map((l) => l.genero).filter(Boolean))].sort();

  const librosFiltrados = libros.filter((libro) => {
    const termino = busqueda.trim().toLowerCase();
    const coincideBusqueda =
      !termino ||
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino);

    const coincideDisponible =
      filtroDisponible === "todos" ||
      (filtroDisponible === "disponible" && libro.disponible) ||
      (filtroDisponible === "prestado" && !libro.disponible);

    const coincideGenero = !filtroGenero || libro.genero === filtroGenero;

    return coincideBusqueda && coincideDisponible && coincideGenero;
  });

  const totalDisponibles = libros.filter((l) => l.disponible).length;

  return (
    <div className="app">
      <Header totalLibros={libros.length} totalDisponibles={totalDisponibles} />

      {errorStorage && (
        <div className="alerta alerta--error" role="alert">
          ⚠️ {errorStorage}
        </div>
      )}

      {/* Pestañas de navegación */}
      <nav className="tabs" aria-label="Secciones">
        <button
          type="button"
          className={`tab ${pestana === "catalogo" ? "tab--activo" : ""}`}
          onClick={() => setPestana("catalogo")}
        >
          📚 Catálogo local
        </button>
        <button
          type="button"
          className={`tab ${pestana === "api" ? "tab--activo" : ""}`}
          onClick={() => setPestana("api")}
        >
          🌐 Buscar en Open Library
        </button>
      </nav>

      <main className="app__contenido">
        {pestana === "catalogo" ? (
          <>
            <section className="app__panel-izquierdo">
              <BookForm onAgregarLibro={agregarLibro} />
            </section>

            <section className="app__panel-derecho">
              <SearchBar valor={busqueda} onChange={setBusqueda} />
              <FilterBar
                filtroDisponible={filtroDisponible}
                setFiltroDisponible={setFiltroDisponible}
                generos={generos}
                filtroGenero={filtroGenero}
                setFiltroGenero={setFiltroGenero}
              />
              <BookList
                libros={librosFiltrados}
                onToggleDisponible={alternarDisponibilidad}
                onEliminar={eliminarLibro}
                onEditar={setLibroEditando}
              />
            </section>
          </>
        ) : (
          <section className="app__panel-completo">
            <ApiSearch onAgregarDesdeApi={agregarLibro} />
          </section>
        )}
      </main>

      <BookEditModal
        libro={libroEditando}
        onGuardar={guardarEdicion}
        onCerrar={() => setLibroEditando(null)}
      />

      <Footer />
    </div>
  );
}

export default App;
