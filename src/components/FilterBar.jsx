/**
 * FilterBar
 * Permite filtrar el catálogo por disponibilidad y género.
 * Es un componente presentacional puro: recibe el estado y los handlers por props.
 */
function FilterBar({ filtroDisponible, setFiltroDisponible, generos, filtroGenero, setFiltroGenero }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__grupo">
        <label className="filter-bar__label">Disponibilidad</label>
        <div className="filter-bar__opciones">
          {["todos", "disponible", "prestado"].map((opcion) => (
            <button
              key={opcion}
              type="button"
              className={`chip ${filtroDisponible === opcion ? "chip--activo" : ""}`}
              onClick={() => setFiltroDisponible(opcion)}
            >
              {opcion.charAt(0).toUpperCase() + opcion.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-bar__grupo">
        <label htmlFor="filtro-genero" className="filter-bar__label">Género</label>
        <select
          id="filtro-genero"
          className="filter-bar__select"
          value={filtroGenero}
          onChange={(e) => setFiltroGenero(e.target.value)}
        >
          <option value="">Todos los géneros</option>
          {generos.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
