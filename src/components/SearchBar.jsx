/**
 * SearchBar
 * Input controlado: el valor y el handler de cambio viven en App.jsx
 * (estado "elevado" / lifted state) y se pasan por props.
 */
function SearchBar({ valor, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="busqueda" className="search-bar__label">
        Buscar en el catálogo
      </label>
      <input
        id="busqueda"
        type="text"
        className="search-bar__input"
        placeholder="Buscar por título o autor..."
        value={valor}
        onChange={(evento) => onChange(evento.target.value)}
      />
    </div>
  );
}

export default SearchBar;
