// Catálogo inicial de la biblioteca comunitaria.
// En la Evaluación 4 este arreglo será reemplazado/complementado por datos
// obtenidos desde una fuente externa (ver sección "Integración externa" del README)
// y por persistencia local (localStorage o backend).

const librosIniciales = [
  {
    id: 1,
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    anio: 1967,
    genero: "Novela",
    isbn: "978-0307474728",
    disponible: true,
  },
  {
    id: 2,
    titulo: "La casa de los espíritus",
    autor: "Isabel Allende",
    anio: 1982,
    genero: "Novela",
    isbn: "978-0525433454",
    disponible: false,
  },
  {
    id: 3,
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    anio: 1963,
    genero: "Novela",
    isbn: "978-8437604572",
    disponible: true,
  },
  {
    id: 4,
    titulo: "El llano en llamas",
    autor: "Juan Rulfo",
    anio: 1953,
    genero: "Cuento",
    isbn: "978-9681601035",
    disponible: true,
  },
  {
    id: 5,
    titulo: "Trilce",
    autor: "César Vallejo",
    anio: 1922,
    genero: "Poesía",
    isbn: "978-8420661230",
    disponible: false,
  },
  {
    id: 6,
    titulo: "Sub-terra",
    autor: "Baldomero Lillo",
    anio: 1904,
    genero: "Cuento",
    isbn: "978-9561127716",
    disponible: true,
  },
];

export default librosIniciales;
