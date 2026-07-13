# PEDW4 - Autenticación con JWT, OAuth y CRUD en MongoDB

Proyecto de la Unidad 4: una API REST con Node.js + Express que gestiona
usuarios con un CRUD sobre MongoDB, autenticación con JWT, login con Google
(OAuth 2.0) y un front-end sencillo que consume la API.

## Tecnologías

**Back-End**
- Node.js + Express
- MongoDB Atlas + Mongoose
- bcryptjs (cifrado de contraseñas)
- jsonwebtoken (JWT)
- passport + passport-google-oauth20 (OAuth con Google)

**Front-End**
- HTML, CSS y JavaScript puro

## Estructura del proyecto

```
PEDW4/
├── backend/
│   ├── server.js                 Punto de entrada (arranca el servidor)
│   └── src/
│       ├── app.js                Configuración de Express y middlewares
│       ├── config/
│       │   ├── db.js             Conexión a MongoDB
│       │   └── passport.js       Estrategia de Google OAuth
│       ├── models/
│       │   └── Usuario.js        Modelo/esquema de Usuario
│       ├── controllers/
│       │   ├── usuarioController.js   Lógica del CRUD
│       │   └── authController.js      Login, perfil y callback de Google
│       ├── middleware/
│       │   └── auth.js           Verifica el token JWT (protege rutas)
│       └── routes/
│           ├── usuarioRoutes.js  Rutas del CRUD
│           └── authRoutes.js     Rutas de login, perfil y Google
└── frontend/
    ├── index.html
    ├── style.css
    └── app.js
```

## Requisitos previos

- Node.js 18 o superior
- Una cuenta gratuita en MongoDB Atlas
- (Opcional para OAuth) Credenciales de Google Cloud Console

## Instalación y ejecución (local)

### 1. Clonar el repositorio

```bash
git clone <URL_DE_TU_REPOSITORIO>
cd PEDW4
```

### 2. Configurar el Back-End

```bash
cd backend
npm install
```

Crea un archivo `.env` dentro de `backend/` (puedes copiar `.env.example`):

```bash
cp .env.example .env
```

Rellena las variables:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto local (por defecto 3000) |
| `MONGO_URI` | Cadena de conexión de MongoDB Atlas |
| `JWT_SECRET` | Clave secreta para firmar los tokens |
| `GOOGLE_CLIENT_ID` | Client ID de Google Cloud (OAuth) |
| `GOOGLE_CLIENT_SECRET` | Client Secret de Google Cloud (OAuth) |
| `GOOGLE_CALLBACK_URL` | `http://localhost:3000/api/auth/google/callback` |
| `SESSION_SECRET` | Clave para la sesión de OAuth |
| `FRONTEND_URL` | URL del front-end (vacío en local) |

Arranca el servidor:

```bash
npm run dev
```

Deberías ver:

```
Conectado a MongoDB Atlas
Servidor escuchando en http://localhost:3000
```

### 3. Abrir el Front-End

Abre `frontend/index.html` en el navegador (doble clic).
Si desplegaste el back-end, cambia la constante `API` en `frontend/app.js`
por la URL de tu servidor en producción.

## Endpoints de la API

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| POST | `/api/usuarios` | Crear usuario (registro) | No |
| GET | `/api/usuarios` | Listar todos los usuarios | No |
| GET | `/api/usuarios/:id` | Obtener un usuario por id | No |
| PUT | `/api/usuarios/:id` | Actualizar un usuario | Sí (token) |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario | Sí (token) |
| POST | `/api/auth/login` | Iniciar sesión y obtener token | No |
| GET | `/api/auth/perfil` | Ver el perfil del usuario logueado | Sí (token) |
| GET | `/api/auth/google` | Iniciar login con Google | No |
| GET | `/api/auth/google/callback` | Retorno de Google (genera token) | No |

Para las rutas protegidas, enviar la cabecera:

```
Authorization: Bearer <token>
```

## Despliegue

La aplicación está desplegada y funcionando:

- **Front-End (Vercel):** https://pedw-4.vercel.app
- **Back-End (Render):** https://pedw4.onrender.com

Detalles:

- **Back-End:** Render (servicio web apuntando a la carpeta `backend/`).
- **Front-End:** Vercel (proyecto apuntando a la carpeta `frontend/`).

Las variables de entorno del back-end se configuran en el panel de Render
(no se sube el archivo `.env`).

> Nota: el plan gratuito de Render suspende el servidor tras unos minutos de
> inactividad, por lo que la primera petición puede tardar ~30-50 segundos en
> responder mientras el servidor se reactiva.