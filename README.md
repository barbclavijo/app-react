# ComicGood

## Integrantes

- Barbara Linda Clavijo

## Descripción

ComicGood es una tienda online de cómics y libros de superhéroes. Permite navegar el catálogo, ver el detalle de cada producto y, con el rol administrador, crear, editar y eliminar productos. La aplicación de React consume una API REST propia, con los datos guardados en MongoDB y autenticación con JWT.

## Temática elegida

Tienda online de cómics de superhéroes y cultura pop, con personajes de universos como DC y Marvel.

## Tecnologías utilizadas

- **Backend:** Node.js, Express, MongoDB, Mongoose, JSON Web Token, bcrypt y cors.
- **Frontend:** React, Vite, React Router, Context API, Bootstrap y jwt-decode.
- **Base de datos:** MongoDB Community Server en desarrollo y MongoDB Atlas en la versión publicada.

## Instalación y ejecución

Requisitos: Node.js y MongoDB Community Server en ejecución.

1. Clonar el repositorio y entrar a la carpeta `app-react`.

2. Backend: crear el archivo `backend/.env` (ver Variables de entorno) y ejecutar:

```
cd backend
npm install
npm run dev
```

La API queda en `http://localhost:5000`.

3. Frontend: crear el archivo `frontend/.env` (ver Variables de entorno) y, en otra terminal, ejecutar:

```
cd frontend
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`.

4. Datos iniciales: la base comienza vacía. Registrar los usuarios de prueba con un POST a `http://localhost:5000/api/users/register`, por ejemplo:

```json
{ "nombre": "Barbara", "email": "admin@comicgood.com", "password": "1234", "role": "admin" }
```

Después, iniciar sesión con un POST a `/api/users/login` y crear las categorías con un POST a `/api/categories`, enviando el token como Bearer:

```json
{ "nombre": "DC Comics" }
```

Los productos se cargan desde el Dashboard de la aplicación.

## Variables de entorno

`backend/.env`

```
MONGO_URI=mongodb://127.0.0.1:27017/comicgood
JWT_SECRET=una_clave_secreta
```

`frontend/.env`

```
VITE_API_URL=http://localhost:5000/api
```

En la versión publicada, `MONGO_URI` y `JWT_SECRET` se configuran en Render, y `VITE_API_URL` en Vercel con el valor `https://comicgood-api.onrender.com/api`.

## Usuarios de prueba

| Rol | Email | Contraseña |
| --- | --- | --- |
| Administrador | admin@comicgood.com | 1234 |
| Usuario | usuario@gmail.com | 1234 |

## Capturas de pantalla

### Inicio
![Inicio](frontend/public/images/pantallainicio.png)

### Login
![Login](frontend/public/images/login.png)

### Inicio con sesión de usuario
![Inicio con sesión de usuario](frontend/public/images/iniciouser.png)

### Inicio con sesión de administrador
![Inicio con sesión de administrador](frontend/public/images/inicioadmin1.png)

### Dashboard (listado)
![Dashboard (listado)](frontend/public/images/paneladmin.png)

### Alta de producto
![Alta de producto](frontend/public/images/adminagregar.png)

### Edición de producto
![Edición de producto](frontend/public/images/editaradmin.png)

### Contacto
![Contacto](frontend/public/images/contacto.png)

## Enlace a la aplicación publicada

- Aplicación: https://comicgood.vercel.app
- API: https://comicgood-api.onrender.com

El frontend está publicado en Vercel, el backend en Render y la base de datos en MongoDB Atlas. 
