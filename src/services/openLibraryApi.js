/**
 * openLibraryApi.js
 * Servicio de integración con Open Library API (https://openlibrary.org/developers/api).
 * API pública, sin autenticación requerida.
 *
 * Funciones disponibles:
 * - buscarPorTitulo(titulo) → busca hasta 5 resultados por título
 * - buscarPorISBN(isbn)    → busca un libro exacto por ISBN
 */

const BASE_URL = "https://openlibrary.org";

/**
 * Normaliza un resultado crudo de Open Library al formato que usa la app.
 */
function normalizarLibro(doc) {
  const isbn = doc.isbn ? doc.isbn[0] : "";
  return {
    titulo: doc.title || "Sin título",
    autor: doc.author_name ? doc.author_name.join(", ") : "Autor desconocido",
    anio: doc.first_publish_year || "—",
    genero: doc.subject ? doc.subject[0] : "Sin clasificar",
    isbn,
  };
}

/**
 * Busca libros por título en Open Library.
 * @param {string} titulo
 * @returns {Promise<Array>} Arreglo de libros normalizados (máx. 5)
 */
export async function buscarPorTitulo(titulo) {
  const termino = encodeURIComponent(titulo.trim());
  const respuesta = await fetch(
    `${BASE_URL}/search.json?title=${termino}&limit=5&fields=title,author_name,first_publish_year,subject,isbn`
  );

  if (!respuesta.ok) {
    throw new Error(`Error al consultar Open Library: ${respuesta.status}`);
  }

  const datos = await respuesta.json();

  if (!datos.docs || datos.docs.length === 0) {
    return [];
  }

  return datos.docs.map(normalizarLibro);
}

/**
 * Busca un libro por ISBN en Open Library.
 * @param {string} isbn
 * @returns {Promise<Object|null>} Libro normalizado o null si no existe
 */
export async function buscarPorISBN(isbn) {
  const isbnLimpio = isbn.replace(/[-\s]/g, "");
  const respuesta = await fetch(
    `${BASE_URL}/api/books?bibkeys=ISBN:${isbnLimpio}&format=json&jscmd=data`
  );

  if (!respuesta.ok) {
    throw new Error(`Error al consultar Open Library: ${respuesta.status}`);
  }

  const datos = await respuesta.json();
  const clave = `ISBN:${isbnLimpio}`;

  if (!datos[clave]) return null;

  const libro = datos[clave];
  return {
    titulo: libro.title || "Sin título",
    autor: libro.authors ? libro.authors.map((a) => a.name).join(", ") : "Autor desconocido",
    anio: libro.publish_date ? libro.publish_date.slice(-4) : "—",
    genero: libro.subjects ? libro.subjects[0]?.name || "Sin clasificar" : "Sin clasificar",
    isbn: isbnLimpio,
  };
}
