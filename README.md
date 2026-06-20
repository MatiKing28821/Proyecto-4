# MisLibros — Catálogo y préstamos para biblioteca comunitaria

Proyecto desarrollado para la **Evaluación 3** del curso de Desarrollo Frontend (INACAP) — *Desarrollo inicial de una SPA con React + Vite e integración de IA*.

## 1. Cliente y problemática

**Cliente:** Biblioteca Comunitaria "Las Encinas" (cliente ficticio), un pequeño espacio de lectura gestionado por vecinos voluntarios de una junta de vecinos.

**Contexto:** La biblioteca reúne un fondo de libros donados por la comunidad y los presta a los vecinos del sector. Toda la gestión actual se hace en un cuaderno físico.

**Problemática detectada:** Al no existir un registro digital, los voluntarios no tienen claridad sobre qué libros tiene la biblioteca, cuáles están disponibles y cuáles están prestados, ni a quién se le prestó cada ejemplar. Esto genera libros perdidos, demoras al buscar un título y dificultad para tomar decisiones (por ejemplo, qué géneros faltan).

**Objetivo de la solución:** Construir **MisLibros**, una aplicación web (SPA) que permita registrar el catálogo de libros, ver de un vistazo su disponibilidad, buscar por título o autor, y sentar la base para gestionar préstamos de forma ordenada y, más adelante, persistente.

## 2. Descripción de la solución

MisLibros es una SPA construida con **React + Vite** que funciona como ficha de catálogo digital: cada libro se muestra como una tarjeta con su número de catálogo, título, autor, año, género, ISBN y un "sello" de estado (Disponible / Prestado), inspirado en el sello de devolución de las bibliotecas tradicionales.

En esta etapa el estado se maneja completamente en memoria mediante **React Hooks (`useState`)**, lo que ya permite **crear, consultar, actualizar (disponibilidad) y eliminar** libros del catálogo desde la interfaz, cumpliendo la lógica funcional que luego se conectará a persistencia real.

## 3. Funcionalidades

### Implementadas en esta evaluación
- Agregar un libro nuevo al catálogo mediante un formulario controlado (Crear).
- Listar el catálogo completo en formato de tarjetas (Consultar).
- Buscar/filtrar libros por título o autor en tiempo real (Consultar).
- Marcar un libro como prestado o devuelto (Actualizar parcial).
- Eliminar un libro del catálogo (Eliminar).
- Contador en vivo de libros catalogados y disponibles.

### Planificadas para evaluaciones siguientes
- Edición completa de los datos de un libro ya registrado.
- Registro de préstamos con nombre del vecino y fecha de devolución estimada.
- Persistencia de datos local (localStorage) y luego backend.
- Validaciones más completas (formato de ISBN, año, campos duplicados).
- Manejo de errores ante fallas de red o datos inválidos.
- Integración con una fuente de datos externa (ver punto 5).

## 4. Estructura del proyecto

```
mislibros-app/
├── index.html
├── src/
│   ├── main.jsx              # Punto de entrada de la app
│   ├── App.jsx                # Componente raíz: estado central (useState) y CRUD local
│   ├── App.css                 # Estilos de componentes
│   ├── index.css                # Tokens de diseño (paleta, tipografía, reset)
│   ├── data/
│   │   └── librosIniciales.js  # Catálogo inicial (mock data, se reemplazará por API/persistencia)
│   └── components/
│       ├── Header.jsx           # Encabezado + contadores (presentacional)
│       ├── SearchBar.jsx         # Input controlado de búsqueda
│       ├── BookForm.jsx           # Formulario controlado para agregar libros (useState propio)
│       ├── BookList.jsx            # Recorre y delega el render a BookCard
│       ├── BookCard.jsx             # Ficha individual de cada libro
│       └── Footer.jsx                # Pie de página
└── README.md
```

La separación de responsabilidades es: `App.jsx` concentra el estado y la lógica (qué pasa cuando se agrega, elimina o cambia un libro); los componentes dentro de `components/` son mayormente presentacionales y reciben datos y funciones por **props**, sin modificar el estado directamente.

## 5. Planificación de integración externa

- **Qué información se necesitará obtener:** datos bibliográficos de un libro (portada, autor, año de publicación, sinopsis breve) a partir de su título o ISBN.
- **Por qué la aplicación requiere información externa:** hoy cada libro se carga manualmente, lo que es lento y propenso a errores de tipeo para los voluntarios. Obtener los datos desde una fuente externa agiliza el registro y mejora la calidad de la información.
- **Cómo aportará valor:** al ingresar un ISBN, el formulario podrá autocompletar título, autor y portada, reduciendo el trabajo manual y haciendo más atractiva la ficha de cada libro para quien navega el catálogo.
- **Fuente propuesta:** [Open Library API](https://openlibrary.org/developers/api), por ser gratuita, no requerir llave de autenticación para búsquedas básicas y tener buena cobertura de literatura en español.

Esta integración no se implementa todavía; el formulario actual ya contempla un campo de ISBN pensado para ese flujo futuro.

## 6. Uso de Git y GitHub

El proyecto se desarrolló usando ramas por funcionalidad y luego integrándolas a `main` mediante merge, evitando trabajar directamente sobre la rama principal. El historial incluye, entre otras, las ramas:

- `feature/configuracion-base`
- `feature/datos-iniciales`
- `feature/componentes-presentacionales`
- `feature/formularios-interactivos`
- `feature/estado-principal-app`
- `feature/estilos-visuales`
- `fix/ajuste-placeholder-isbn`

Cada una con commits descriptivos y su correspondiente merge a `main`, visible con `git log --oneline --graph --all`.

## 7. Uso de Inteligencia Artificial

Se utilizó **Claude (Anthropic)** como apoyo durante el desarrollo, principalmente para acelerar el armado de la base técnica y para validar decisiones de diseño y estructura, dejando que el estudiante revise, entienda y ajuste el resultado antes de presentarlo.

### Prompts utilizados (resumen de la conversación real)
1. *"necesito hacer la evaluacion 3 como lo hacemos"* — solicitud de guía general para abordar la evaluación.
2. *"Prefiero que me propongas opciones"* (sobre el cliente/problemática a resolver).
3. *"Avanzado, solo necesito apoyo puntual"* (sobre el nivel de manejo de React/Vite/Git).
4. *"Que tú armes el proyecto completo aquí y yo lo subo a GitHub"* (sobre la modalidad de trabajo).
5. *"D: Biblioteca MisLibros"* — selección final de la idea de proyecto entre las opciones propuestas por la IA.

### Recomendaciones obtenidas
- Cuatro propuestas de cliente/problemática ampliables a CRUD + API externa (veterinaria, recetario, inventario de almacén, biblioteca comunitaria).
- Estructura modular sugerida: separar componentes presentacionales (`Header`, `Footer`, `BookCard`, `BookList`) de componentes con estado propio (`BookForm`, `SearchBar`) y de un componente raíz que centraliza el estado (`App.jsx`).
- Uso de flujo de Git con una rama por funcionalidad y merge a `main`, en vez de trabajar todo directamente sobre `main`.
- Propuesta de diseño visual con identidad propia (ficha de catálogo con "sello" de disponibilidad) en lugar de una plantilla genérica.

### Ajustes y decisiones del estudiante
> **Nota para quien complete este README:** esta sección debe reflejar tus propios ajustes. Te sugerimos, antes de entregar, modificar al menos un detalle real (un color, un texto, agregar un campo, cambiar el nombre de la biblioteca, etc.), probarlo y anotar aquí qué cambiaste y por qué. Esto demuestra que la IA fue un apoyo y no un reemplazo del trabajo propio, y te prepara para explicar el proyecto en la Evaluación 4.
>
> Ejemplo de formato a completar:
> - *Cambié ___ porque ___.*
> - *Decidí mantener ___ tal como lo propuso la IA porque ___.*

## 8. Avance general realizado

A la fecha de esta entrega, el proyecto cuenta con: estructura de carpetas organizada, 6 componentes propios comunicados por props, manejo de estado con `useState` para el catálogo, la búsqueda y el formulario, un flujo funcional de alta/baja/cambio de estado de libros operando en memoria, definición clara del cliente y la problemática, planificación de la futura integración externa, y un historial de Git con ramas y merges hacia `main`. Queda pendiente para la Evaluación 4: persistencia, edición completa, validaciones avanzadas, manejo de errores y la conexión real con la API externa.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```
