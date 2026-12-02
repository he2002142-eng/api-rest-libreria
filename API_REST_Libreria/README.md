# API REST - Librería

API REST para administrar el catálogo de una librería. Incluye CRUD, validación de datos, documentación Swagger UI (OpenAPI 3.0) y pruebas automatizadas.

## Requisitos
- Node.js 18 o superior
- npm
- Visual Studio Code (recomendado)

## Instalación y ejecución local

1. Descomprime el proyecto y abre la carpeta `api-rest-libreria` en Visual Studio Code.
2. Abre la terminal integrada.
3. Instala las dependencias:

```bash
npm install
```

4. Copia `.env.example` como `.env` (opcional; el puerto predeterminado es 3000).
5. Inicia el servidor:

```bash
npm start
```

Para desarrollo con reinicio automático:

```bash
npm run dev
```

## Direcciones locales
- API: http://localhost:3000
- Catálogo: http://localhost:3000/api/libros
- Documentación Swagger: http://localhost:3000/api-docs
- Especificación OpenAPI JSON: http://localhost:3000/openapi.json

## Endpoints

| Método | Ruta | Descripción | Respuesta esperada |
|---|---|---|---|
| GET | `/api/libros` | Lista todos los libros | 200 |
| GET | `/api/libros/:id` | Consulta un libro | 200, 400 o 404 |
| POST | `/api/libros` | Crea un libro | 201 o 400 |
| PUT | `/api/libros/:id` | Reemplaza los datos de un libro | 200, 400 o 404 |
| DELETE | `/api/libros/:id` | Elimina un libro | 200, 400 o 404 |

Los errores inesperados se responden con 500.

## Ejemplo JSON para POST y PUT

```json
{
  "titulo": "Pedro Páramo",
  "autor": "Juan Rulfo",
  "genero": "Novela",
  "editorial": "Fondo de Cultura Económica",
  "anio": 1955,
  "precio": 150,
  "existencias": 5
}
```

Todos los campos son obligatorios. `anio` y `existencias` deben ser enteros; `precio` debe ser un número mayor o igual a cero. El ID se genera automáticamente y no se envía en el cuerpo.

## Pruebas automatizadas

```bash
npm test
```

Las pruebas verifican consulta general, consulta por ID, creación, validación, actualización, eliminación y rutas inexistentes.

## Publicar en Render

1. Crea una cuenta en https://render.com.
2. Crea un repositorio nuevo en GitHub y sube el contenido de esta carpeta.
3. En Render selecciona **New +** y después **Web Service**.
4. Conecta el repositorio de GitHub.
5. Configura:
   - **Name:** `api-rest-libreria` (o un nombre disponible)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free, si aparece disponible en tu cuenta/región.
6. Pulsa **Create Web Service** y espera a que termine el despliegue.
7. Render mostrará una URL similar a `https://api-rest-libreria.onrender.com`.
8. Comprueba:
   - `https://TU-APP.onrender.com/`
   - `https://TU-APP.onrender.com/api/libros`
   - `https://TU-APP.onrender.com/api-docs`
9. Entrega la URL base de producción y, si te lo solicitan, la URL de Swagger.

### Importante sobre los datos
Esta versión usa almacenamiento en memoria para que el proyecto sea sencillo de instalar y probar. Los libros iniciales se cargan al iniciar el servidor y los cambios se conservan mientras el proceso siga activo. Al reiniciar o volver a desplegar la aplicación, los cambios se pierden. Para un sistema real o una demostración que requiera persistencia, conecta una base de datos PostgreSQL administrada (por ejemplo, Supabase o Neon) y sustituye la capa `src/data/libros.js`.

## Códigos HTTP utilizados
- 200: solicitud procesada correctamente.
- 201: recurso creado.
- 400: solicitud o datos inválidos.
- 404: recurso o ruta no encontrados.
- 500: error interno inesperado.

## Estructura

```text
api-rest-libreria/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── data/
│   │   └── libros.js
│   ├── routes/
│   │   └── libros.js
│   └── utils/
│       └── validarLibro.js
├── test/
│   └── libros.test.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```
