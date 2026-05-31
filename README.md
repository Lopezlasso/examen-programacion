# CRUD Spotify Playlists

## Descripción

Proyecto académico de gestión de playlists de Spotify. Incluye un **backend RESTful** desarrollado con Node.js, Express, MongoDB y Mongoose, además de un **frontend** creado con HTML, CSS, JavaScript, Bootstrap, Fetch API y manipulación del DOM.

El sistema permite crear, listar, consultar, actualizar y eliminar playlists almacenadas en MongoDB.

---

## Tecnologías utilizadas

### Backend

* Node.js
* Express
* MongoDB Atlas
* Mongoose
* dotenv
* CORS

### Frontend

* HTML
* CSS
* JavaScript
* Bootstrap
* Fetch API
* DOM

---

## Instalación

Para instalar las dependencias del proyecto, ejecutar:

```bash
npm install
```

---

## Ejecución

Para iniciar el servidor, ejecutar:

```bash
npm start
```

Servidor local:

```txt
http://localhost:3000
```

Frontend:

```txt
http://localhost:3000
```

API:

```txt
http://localhost:3000/api/spotify
```

---

## Variables de entorno

El archivo `.env` debe estar en la raíz del proyecto y debe contener:

```env
PORT=3000
MONGO_URI=tu_cadena_de_conexion
```

La variable `MONGO_URI` se usa para conectar el backend con la base de datos MongoDB Atlas.

---

## Backend

El backend fue desarrollado con Node.js, Express y MongoDB. Se organizó usando una estructura modular con carpetas para configuración, modelos, controladores y rutas.

### Estructura del backend

```txt
config/
controllers/
models/
routes/
.env
app.js
server.js
package.json
```

### Funciones del backend

* Conexión a MongoDB usando Mongoose.
* Modelo específico para playlists de Spotify.
* Controlador con operaciones CRUD.
* Rutas RESTful para consumir la API.
* Manejo de códigos de estado HTTP.
* Validaciones básicas en el modelo.
* Respuestas JSON para el frontend.

---

## Modelo de datos

El modelo de Spotify Playlists maneja información relacionada con playlists, como:

* nombrePlaylist
* categoria
* generoPrincipal
* descripcion
* cantidadCanciones
* duracionMinutos
* seguidores
* estado
* enlaceSpotify
* esPublica

---

## Rutas de la API

| Método | Ruta               | Descripción                  |
| ------ | ------------------ | ---------------------------- |
| GET    | `/api`             | Verifica que la API funciona |
| GET    | `/api/spotify`     | Obtiene todas las playlists  |
| GET    | `/api/spotify/:id` | Obtiene una playlist por ID  |
| POST   | `/api/spotify`     | Crea una playlist            |
| PUT    | `/api/spotify/:id` | Actualiza una playlist       |
| DELETE | `/api/spotify/:id` | Elimina una playlist         |

---

## Frontend

El frontend fue creado dentro de la carpeta `public` usando HTML, CSS, JavaScript y Bootstrap. Consume la API del backend mediante `fetch` y actualiza la interfaz usando manipulación del DOM.

### Estructura del frontend

```txt
public/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

### Funcionalidades del frontend

* Lista todas las playlists desde la base de datos.
* Muestra los registros en una tabla dinámica.
* Permite crear playlists nuevas desde un formulario.
* Permite editar playlists existentes.
* Permite eliminar playlists.
* Usa Fetch API para comunicarse con el backend.
* Usa manipulación del DOM para actualizar la vista.
* Usa Bootstrap para diseño responsivo.
* Muestra alertas visuales de éxito y error.
* Incluye botones para editar, eliminar, cancelar edición y recargar datos.

---

## Consumo de la API desde el frontend

El frontend consume las rutas del backend con JavaScript usando `fetch`.

Operaciones usadas:

```txt
GET /api/spotify
POST /api/spotify
GET /api/spotify/:id
PUT /api/spotify/:id
DELETE /api/spotify/:id
```

Esto permite que el usuario pueda manejar las playlists directamente desde la interfaz web.

---

## Pruebas realizadas

Se probaron correctamente las siguientes operaciones del CRUD:

* POST: crear registros.
* GET: listar todos los registros.
* GET por ID: consultar un registro específico.
* PUT: actualizar un registro existente.
* DELETE: eliminar un registro.

También se validó la integración del frontend con el backend.

---

## Registros de prueba

Se realizaron pruebas con registros de playlists como:

1. Spotify Chill Study
2. Spotify Urban Hits

Durante las pruebas se verificó que los registros se crearan, listaran, actualizaran y eliminaran correctamente desde la API y desde el frontend.

---

## Validación de la rúbrica

| Criterio                            | Estado   |
| ----------------------------------- | -------- |
| Backend funcional con CRUD completo | Cumplido |
| Estructura modular del backend      | Cumplido |
| Conexión con MongoDB                | Cumplido |
| Modelo específico de datos          | Cumplido |
| Frontend con HTML, CSS y JavaScript | Cumplido |
| Consumo asíncrono con Fetch API     | Cumplido |
| Manipulación del DOM                | Cumplido |
| Diseño responsivo con Bootstrap     | Cumplido |
| Documentación en README.md          | Cumplido |

---

## Resultado final

El proyecto cumple con los requerimientos solicitados para el backend, frontend, documentación y pruebas CRUD.

Se implementó un sistema completo de gestión de playlists de Spotify con Node.js, Express, MongoDB, Mongoose, HTML, CSS, JavaScript, Bootstrap, Fetch API y DOM.
