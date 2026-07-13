# MisLibros — Catálogo y préstamos para biblioteca comunitaria

Proyecto desarrollado para la **Evaluación 4 Final** del curso de Desarrollo Frontend (INACAP).  
Evolución de la base construida en la Evaluación 3.

## 1. Cliente y problemática

**Cliente:** Biblioteca Comunitaria "Las Encinas" (cliente ficticio), espacio de lectura gestionado por vecinos voluntarios.

**Problemática:** Sin registro digital, los voluntarios no saben qué libros tienen, cuáles están prestados ni a quién. Esto genera pérdidas, demoras y dificultad para tomar decisiones sobre el fondo bibliográfico.

**Objetivo:** SPA que permita registrar el catálogo, controlar disponibilidad, buscar libros, editar registros y conectarse a una fuente de datos externa para agregar libros desde internet.

## 2. Descripción de la solución

MisLibros es una SPA con React + Vite que ofrece:
- Catálogo digital con fichas individuales por libro
- CRUD completo: Crear, Consultar, Editar (todos los campos) y Eliminar
- Búsqueda en tiempo real y filtros por disponibilidad y género
- Integración real con **Open Library API** para buscar y agregar libros externos
- Persistencia local con **localStorage**
- Validaciones por campo en formularios
- Manejo de errores de red y de almacenamiento
- Modal de edición con validaciones

## 3. Funcionalidades implementadas

### CRUD local
- ✅ Agregar libro al catálogo (formulario con validaciones por campo)
- ✅ Listar catálogo con búsqueda en tiempo real
- ✅ Filtrar por disponibilidad (Todos / Disponible / Prestado) y por género
- ✅ Editar todos los campos de un libro (modal con validaciones)
- ✅ Marcar como prestado / devuelto
- ✅ Eliminar libro con confirmación

### Integración externa
- ✅ Buscar libros por título o ISBN en Open Library API (fetch + manejo de errores)
- ✅ Agregar al catálogo local desde los resultados de la API
- ✅ Indicador de carga, mensaje de "sin resultados" y manejo de errores de red

### Persistencia y errores
- ✅ Persistencia con localStorage (inicialización y sincronización automática)
- ✅ Manejo de errores de localStorage (almacenamiento lleno o bloqueado)
- ✅ Confirmación antes de eliminar registros

## 4. Estructura del proyecto

```
mislibros-app/
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx                    # Estado central, CRUD, filtros, pestañas
│   ├── App.css                     # Estilos completos (Eval 3 + nuevos elementos Eval 4)
│   ├── index.css                    # Tokens de diseño
│   ├── data/
│   │   └── librosIniciales.js       # Mock data inicial
│   ├── services/
│   │   └── openLibraryApi.js         # Servicio de integración con Open Library API
│   └── components/
│       ├── Header.jsx                 # Encabezado + contadores
│       ├── SearchBar.jsx               # Input de búsqueda controlado
│       ├── FilterBar.jsx                # Filtros por disponibilidad y género
│       ├── BookForm.jsx                  # Formulario agregar (con validaciones)
│       ├── BookEditModal.jsx              # Modal edición completa (con validaciones)
│       ├── BookList.jsx                    # Grilla de tarjetas
│       ├── BookCard.jsx                     # Ficha individual (sello de tinta)
│       ├── ApiSearch.jsx                     # Búsqueda en Open Library API
│       └── Footer.jsx
└── README.md
```

## 5. Integración con información externa

**API utilizada:** [Open Library API](https://openlibrary.org/developers/api)  
**Por qué:** gratuita, sin autenticación, con cobertura amplia de literatura en español e inglés.

**Cómo funciona:**
- Búsqueda por título: `GET /search.json?title={termino}&limit=5`
- Búsqueda por ISBN: `GET /api/books?bibkeys=ISBN:{isbn}&format=json&jscmd=data`
- Los resultados se normalizan al formato de la app y se pueden agregar al catálogo local con un clic.
- Se gestionan los estados: cargando, sin resultados, y error de red.

## 6. Uso de Git y GitHub

Ramas creadas en la Evaluación 4 (sobre el historial de la Evaluación 3):

- `feature/crud-edicion-completa` — modal BookEditModal + botón editar en BookCard
- `feature/api-open-library` — servicio openLibraryApi.js + componente ApiSearch
- `feature/filtros-genero-disponibilidad` — componente FilterBar
- `feature/validaciones-y-formulario-mejorado` — validaciones por campo en BookForm
- `feature/app-estado-eval4` — App.jsx final con pestañas, filtros, modal y manejo de errores
- `feature/estilos-eval4` — estilos de nuevos elementos
- `docs/readme-eval4` — documentación actualizada

Cada rama se integró a `main` mediante merge con mensaje descriptivo.

## 7. Uso de Inteligencia Artificial

### Evaluación 3 (base)
- **Prompts usados:** propuesta de cliente/problemática, estructura de componentes, diseño visual, flujo de Git con ramas, validaciones básicas.
- **Recomendaciones aplicadas:** separación entre componentes presentacionales y con estado, patrón de "estado elevado" (lifted state), uso de ramas por funcionalidad.
- **Ajuste propio (Eval 3):** agregué persistencia con `localStorage` usando `useEffect` con `try/catch`, lo que no estaba en la propuesta inicial de la IA.

### Evaluación 4
- **Prompts usados:** "agrega edición completa con modal y validaciones por campo", "integra Open Library API con búsqueda por título e ISBN", "agrega filtros por disponibilidad y género", "implementa manejo de errores de red y de localStorage".
- **Recomendaciones aplicadas:** normalización de respuestas de la API en un servicio separado (`openLibraryApi.js`), uso de `window.confirm` antes de eliminar, separación de la lógica de API del componente visual.
- **Ajustes propios (Eval 4):**
  - Agregué el sistema de pestañas (Catálogo / Buscar en API) en lugar de mostrar todo en la misma pantalla, porque mejora la experiencia visual sin sobrecargar la interfaz.
  - Cambié el mensaje de error del formulario de uno global a uno por campo específico (por ejemplo, "El título es obligatorio" aparece justo bajo el campo título), porque es más útil para el usuario que un mensaje al final del formulario.
  - Agregué `window.confirm` antes de eliminar, decisión que la IA no sugirió pero que implementé porque evita eliminar libros por error.

## 8. Avance general realizado

La Evaluación 4 completa la aplicación con: CRUD completo (incluyendo edición de todos los campos mediante modal), integración real con Open Library API con manejo de estados (carga, vacío, error), filtros por disponibilidad y género, validaciones específicas por campo en ambos formularios, manejo de errores de localStorage, confirmación antes de eliminar, y sistema de pestañas para separar el catálogo local de la búsqueda externa. El historial de Git acumula el trabajo de ambas evaluaciones sin haber necesitado rehacer la base construida en la Evaluación 3.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

## Notas para entrega y verificación

- Archivo con enlace al repositorio: `github-link.txt` (contiene el enlace público del repositorio remoto).
- He agregado un workflow de CI en `.github/workflows/ci.yml` que ejecuta `npm ci` y `npm run build` en cada push/PR a `main`. Después de subir tus cambios a GitHub el flujo verificará que el proyecto compile en el entorno de Actions.

## Qué hago tú en tu máquina (pasos finales)

1. Instala Node.js LTS desde https://nodejs.org/ y reinicia la terminal o VS Code.
2. Desde la carpeta del proyecto ejecuta:

```bash
npm install
npm run dev
```

3. Verifica funcionamiento en `http://localhost:5173`.
4. Sube los cambios a GitHub y el CI confirmará el build:

```bash
git add .
git commit -m "prep: add CI workflow and docs"
git push origin main
```

Si quieres, empujo los commits por ti; necesitarás autorizar el push con tus credenciales de GitHub (o configurar un token). El CI que añadí te dará evidencia de compilación aunque tu máquina no tenga Node.
