Marketplace L-Suba
Descripción del Proyecto

Marketplace L-Suba es una plataforma digital orientada a productores locales que busca facilitar la publicación y consulta de productos mediante una arquitectura basada en microservicios.

El sistema permite la autenticación de usuarios, gestión de perfiles y administración básica de productos, estableciendo una base tecnológica escalable para futuras funcionalidades relacionadas con comercio electrónico local.

Autor

Cristhian Javier Garcia Landinez

Objetivo

Desarrollar una solución tecnológica que permita fortalecer la visibilidad de productores locales mediante una plataforma digital moderna, segura y escalable.

Arquitectura del Sistema

El proyecto implementa una arquitectura de microservicios compuesta por:

API Gateway

Punto central de acceso a los servicios del sistema.

Auth Service

Responsable de:

Registro de usuarios
Inicio de sesión
Generación de tokens JWT
Seguridad mediante bcrypt
User Service

Responsable de:

Gestión de perfiles de usuario
Validación de autenticación
Product Service

Responsable de:

Registro de productos
Consulta de productos
Base de Datos

PostgreSQL para persistencia de la información.

Tecnologías Utilizadas
Node.js
Express.js
PostgreSQL
JWT (JSON Web Token)
bcrypt
Docker
Docker Compose
Swagger
API Gateway
Arquitectura de Microservicios
Estructura del Proyecto
conexion-local-Suba
│
├── api-gateway
│
├── services
│   ├── auth-service
│   ├── user-service
│   └── product-service
│
├── docker-compose.yml
│
└── README.md
Instalación
Clonar el proyecto
git clone <url-del-repositorio>
Instalar dependencias

Auth Service

cd services/auth-service
npm install

User Service

cd services/user-service
npm install

Product Service

cd services/product-service
npm install

API Gateway

cd api-gateway
npm install
Ejecución Local
Iniciar PostgreSQL
docker run --name postgres-mkplace \
-e POSTGRES_PASSWORD=123456 \
-e POSTGRES_DB=mkplace \
-p 5432:5432 \
-d postgres
Iniciar Servicios

Auth Service

npm start

User Service

npm start

Product Service

npm start

API Gateway

npm start
Docker Compose

Para levantar la solución completa:

docker compose up --build
Documentación API

La documentación de los endpoints se encuentra disponible mediante Swagger.

Ejemplos de endpoints:

Auth
POST /auth/register
POST /auth/login
Users
GET /users/profile
Products
GET /products
POST /products
Seguridad

La autenticación se implementa mediante:

JWT
Hashing de contraseñas con bcrypt
Validación de tokens
Futuras Mejoras
Carrito de compras
Gestión de pedidos
Pasarela de pagos
Sistema de calificaciones
Chat entre usuarios
Panel administrativo
Licencia

Proyecto académico desarrollado para fines educativos.