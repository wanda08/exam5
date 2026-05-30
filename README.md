# TaskSync Seguro - JWT + Socket.IO + HTTPS

## Objetivo

El objetivo de este examne, es fortalecer la aplicación TaskSync mediante la implementación de mecanismos de seguridad basados en autenticación JWT, protección de rutas, validación de conexiones en tiempo real con Socket.IO y comunicación segura mediante HTTPS.

# Tecnologías utilizadas

## Backend

* Node.js
* Express
* Socket.IO
* JWT (jsonwebtoken)
* bcrypt
* dotenv
* HTTPS (SSL/TLS)

## Frontend

* Angular 21
* HttpClient
* Session Storage

# Funcionalidades implementadas

## Autenticación de usuarios

La aplicación permite:

* Registro de nuevos usuarios.
* Inicio de sesión.
* Almacenamiento seguro de contraseñas utilizando bcrypt.
* Generación de tokens JWT con expiración de 1 hora.

## Protección de rutas

Se implementó un middleware de autenticación encargado de validar los tokens JWT antes de permitir el acceso a las rutas protegidas.

### Rutas protegidas

* GET /tasks
* POST /tasks
* PUT /tasks/:id
* DELETE /tasks/:id

Si el token es inválido o no existe, el servidor responde con un error de autorización.

---

## Comunicación en tiempo real segura

Socket.IO fue configurado para validar el token JWT durante la conexión inicial.

Características:

* Verificación del token antes de aceptar la conexión.
* Rechazo de usuarios no autenticados.
* Asociación del usuario autenticado al socket conectado.

---

## Frontend Angular

Se desarrollaron las siguientes vistas:

### Login

Permite iniciar sesión utilizando credenciales registradas.

### Registro

Permite crear nuevos usuarios.

### Tasks

Muestra la sección protegida de la aplicación después de la autenticación.

---

## Manejo de JWT

El token JWT:

* Se almacena en sessionStorage.
* Se envía automáticamente en las peticiones HTTP mediante un interceptor.
* Se elimina al cerrar sesión.

---

# Opción seleccionada

## Opción B: HTTPS con certificados SSL/TLS

Se implementó HTTPS utilizando certificados autofirmados.

### Implementación

* Generación de certificado SSL autofirmado.
* Configuración del servidor HTTPS en Node.js.
* Consumo seguro desde Angular.

### Beneficios de HTTPS

HTTPS protege la información transmitida entre cliente y servidor mediante cifrado.

Ventajas:

* Confidencialidad de los datos.
* Protección contra ataques Man-in-the-Middle.
* Integridad de la información transmitida.
* Mayor seguridad en la autenticación.

### Limitación

Al utilizar certificados autofirmados, los navegadores muestran advertencias de seguridad porque el certificado no ha sido emitido por una entidad certificadora reconocida.

---

# Estructura del proyecto

tasksync-seguro/

├── backend/

│   ├── routes/

│   ├── middleware/

│   ├── data/

│   ├── server.js

│   └── .env

│

└── frontend/

```
├── src/

├── angular.json

└── package.json
```

---

# Ejecución del Backend

Ingresar a la carpeta backend:

```bash
cd backend
```

Instalar dependencias:

```bash
npm install
```

Ejecutar servidor:

```bash
node server.js
```

Servidor disponible en:

```text
http://localhost:3000
```

o

```text
https://localhost:3000
```

según la configuración seleccionada.

---

# Ejecución del Frontend

Ingresar a la carpeta frontend:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Iniciar Angular:

```bash
ng serve
```

Aplicación disponible en:

```text
http://localhost:4200
```


# Evidencias
vease video en plataforma

# Conclusión

Durante esta práctica se logró mejorar la seguridad de la aplicación TaskSync para que únicamente los usuarios autorizados puedan acceder a sus funciones. Se implementó un sistema de registro e inicio de sesión que permite identificar a cada usuario antes de utilizar la aplicación.

Por ejemplo, cuando un usuario inicia sesión correctamente, el sistema le entrega un identificador temporal que le permite acceder a sus tareas. Si una persona intenta entrar sin haber iniciado sesión o utiliza información incorrecta, el acceso es rechazado automáticamente.

También se protegieron las operaciones más importantes, como consultar, crear, modificar y eliminar tareas, evitando que usuarios no autorizados puedan realizar cambios en la información. Además, la comunicación entre el cliente y el servidor se realiza de forma más segura para reducir el riesgo de que los datos sean interceptados durante su envío.

En general, esta práctica permitió comprender la importancia de implementar medidas de seguridad en aplicaciones web, ya que ayudan a proteger la información de los usuarios y a garantizar que solamente las personas autorizadas puedan acceder a los recursos del sistema.

----
# Autor
Wendolyn Axel Moran Hernandez 24200174
