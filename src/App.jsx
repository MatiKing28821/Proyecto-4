import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import librosIniciales from "./data/librosIniciales";
import "./App.css";

/**
 * App
 * Componente raíz: concentra el estado de la aplicación (Hooks) y lo
 * distribuye a los componentes hijos mediante props. Las acciones que
 * modifican el estado (crear, actualizar, eliminar) también se pasan
 * como funciones por props, manteniendo a los hijos "tontos" (presentacionales).
 *
 * NOTA para próximas evaluaciones:
 * - `libros` hoy nace de un arreglo local (librosIniciales). Cuando se
 *   incorpore persistencia, este estado se inicializará leyendo desde
 *   localStorage / backend y cada acción (agregar, editar, eliminar)
 *   además de actualizar el estado, deberá sincronizar con esa fuente.
 * - `agregarLibro`, `eliminarLibro` y `alternarDisponibilidad` ya
 *   representan el Create, Delete y Update del futuro CRUD completo.
 *   Falta un "editar todos los campos", que se añadirá sobre esta misma base.
 */
function App() {
  const [libros, setLibros] = useState(librosIniciales);
  const [busqueda, setBusqueda] = useState("");

  function agregarLibro(nuevoLibro) {
    setLibros((librosActuales) => [
      ...librosActuales,
      { ...nuevoLibro, id: Date.now() },
    ]);
  }

  function eliminarLibro(id) {
    setLibros((librosActuales) =>
      librosActuales.filter((libro) => libro.id !== id)
    );
  }

  function alternarDisponibilidad(id) {
    setLibros((librosActuales) =>
      librosActuales.map((libro) =>
        libro.id === id ? { ...libro, disponible: !libro.disponible } : libro
      )
    );
  }

  const librosFiltrados = libros.filter((libro) => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return true;
    return (
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino)
    );
  });

  const totalDisponibles = libros.filter((libro) => libro.disponible).length;

  return (
    <div className="app">
      <Header totalLibros={libros.length} totalDisponibles={totalDisponibles} />

      <main className="app__contenido">
        <section className="app__panel-izquierdo">
          <BookForm onAgregarLibro={agregarLibro} />
        </section>

        <section className="app__panel-derecho">
          <SearchBar valor={busqueda} onChange={setBusqueda} />
          <BookList
            libros={librosFiltrados}
            onToggleDisponible={alternarDisponibilidad}
            onEliminar={eliminarLibro}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
