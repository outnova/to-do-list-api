# To-Do List RESTful API

A simple **RESTful API for a To-Do List application** built with **Node.js** and **Express**.
It includes authentication with JWT, user management, and task management.

---

## 🚀 Requirements

Make sure you have the following installed on your system:

* **Node.js** (v18 or higher recommended)
* **npm** (comes with Node.js)
* A relational database (e.g. **MySQL** or **MariaDB**)

---

## 📦 Installation

1. **Clone the repository**

```bash
git clone https://github.com/outnova/to-do-list-api.git
cd to-do-list-api
```

2. **Install dependencies**

```bash
npm install
```

3. **Create the environment file**

Create a file named **`.env`** in the root of the project and add the following variables:

```env
# --- DATABASE SETUP ---
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_database_name

# --- SECURITY KEYS ---
# JWT
JWT_SECRET=your_jwt_secret

# Cookie Secret
COOKIE_SECRET=your_cookie_secret
```

> ⚠️ These values are only examples. Replace them with your own configuration.

---

## ▶️ Running the Project

To start the server in development mode:

```bash
npm run dev
```

Or in production mode:

```bash
npm start
```

The API will be available at:

```
http://localhost:8080
```

---

## 📂 Project Structure

```text
config/          # Database and auth configuration
controllers/     # Request logic (auth, users, tasks)
middleware/      # Authentication and validation middleware
models/          # Database models
routes/           # API routes
.env              # Environment variables (not committed)
server.js         # Application entry point
```

---

## 🔐 Authentication

* Authentication is handled using **JWT (JSON Web Tokens)**.
* Protected routes require a valid token sent in the request headers.
* Cookies can be used for storing authentication data.

---

## 📝 API Features

* User registration and login
* JWT-based authentication
* Create, read, update, and delete tasks
* Secure routes using middleware

---

## 📌 Notes

* This project is intended for learning and small-scale applications.
* Make sure your database is created before running the API.

---

# 📘 API REST de Lista de Tareas

Una **API RESTful sencilla para una aplicación de lista de tareas**, construida con **Node.js** y **Express**.
Incluye autenticación con JWT, gestión de usuarios y manejo de tareas.

---

## 🚀 Requisitos

Asegúrate de tener instalado lo siguiente:

* **Node.js** (v18 o superior recomendado)
* **npm**
* Una base de datos relacional (por ejemplo **MySQL** o **MariaDB**)

---

## 📦 Instalación

1. **Clonar el repositorio**

```bash
git clone https://github.com/outnova/to-do-list-api.git
cd to-do-list-api
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Crear el archivo de entorno**

Crea un archivo llamado **`.env`** en la raíz del proyecto y agrega lo siguiente:

```env
# --- DATABASE SETUP ---
DB_HOST=localhost
DB_USER=usuario_db
DB_PASSWORD=contraseña_db
DB_NAME=nombre_base_datos

# --- SECURITY KEYS ---
# JWT
JWT_SECRET=clave_secreta_jwt

# Cookie Secret
COOKIE_SECRET=clave_secreta_cookie
```

> ⚠️ Los valores son solo de ejemplo. Debes reemplazarlos por los tuyos.

---

## ▶️ Ejecución del Proyecto

Para iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

O en modo producción:

```bash
npm start
```

La API estará disponible en:

```
http://localhost:8080
```

---

## 📂 Estructura del Proyecto

```text
config/          # Configuración de base de datos y autenticación
controllers/     # Lógica de las peticiones (auth, usuarios, tareas)
middleware/      # Middlewares de autenticación y validaciones
models/          # Modelos de base de datos
routes/           # Rutas de la API
.env              # Variables de entorno (no versionado)
server.js         # Punto de entrada de la aplicación
```

---

## 🔐 Autenticación

* La autenticación se maneja con **JWT (JSON Web Tokens)**.
* Las rutas protegidas requieren un token válido en los headers.
* Se pueden usar cookies para almacenar información de sesión.

---

## 📝 Funcionalidades de la API

* Registro e inicio de sesión de usuarios
* Autenticación basada en JWT
* Crear, listar, actualizar y eliminar tareas
* Protección de rutas mediante middleware

---

## 📌 Notas

* Proyecto orientado a fines educativos y APIs pequeñas.
* Asegúrate de que la base de datos exista antes de ejecutar la aplicación.

https://roadmap.sh/projects/todo-list-api