# Todo App - FrontEnd

Frontend desarrollado como parte de una prueba técnica, enfocado en el consumo de una API REST construida en NestJS, autenticación con JWT y una arquitectura moderna usando Angular con componentes standalone.

---

## Stack Tecnológico

- **Angular 21** (Standalone Components)
- **Node.js** (20.19.4)
- **CoreUI** (UI Library basada en Bootstrap)
- **RxJS** para manejo de flujos asíncronos
- **JWT** para autenticación
- **TypeScript**

---

##  Arquitectura

### Standalone Components
La aplicación utiliza la arquitectura moderna de Angular basada en **Standalone Components**, eliminando la necesidad de NgModules y simplificando la estructura del proyecto.

---

### Lazy Loading
Se implementó **Lazy Loading** tanto de componentes como de rutas:

- `loadComponent` para vistas individuales
- `loadChildren` para rutas de funcionalidades completas
---
### Protección de Rutas (AuthGuard)

Las rutas privadas están protegidas mediante AuthGuard, evitando el acceso a usuarios no autenticados.
El guard se aplica a nivel del layout principal para proteger todas las rutas hijas.
---
### Interceptor JWT

Se implementó un HTTP Interceptor funcional para adjuntar automáticamente el token JWT en cada petición HTTP.

	•	El token se obtiene desde localStorage
	•	Se añade en el header Authorization: Bearer <token>

---
### Manejo de Autenticación y RxJS

El servicio de autenticación utiliza RxJS Observables junto con el operador tap para manejar efectos secundarios, como el almacenamiento del token y la información del usuario tras el login.
---

### Consumo de API

El frontend consume la API REST desarrollada en el proyecto backend, utilizando endpoints protegidos con JWT para operaciones autenticadas.

---
### Libreria de Diseño

Se utilizó CoreUI, una librería de componentes basada en Bootstrap, para acelerar el desarrollo de la interfaz y mantener una experiencia visual consistente y responsiva.

La implementación se basó en la documentación oficial:

- CoreUI Angular – Getting Started  
  https://coreui.io/angular/docs/getting-started/introduction/

La documentación fue utilizada como guía para:
- Configuración inicial del proyecto
- Uso de componentes UI
- Estructura de layout y navegación
- Integración con Angular Standalone Components

---
### Variables de Entorno

El proyecto utiliza variables de entorno para configurar la URL del backend.
```bash
src/environments/environment.example.ts
```

## Instalación y Ejecución

Nota: Es importante tener Angular CLI instalado, asi como tambien contar con la versión de Node 20.19.4 o superior


1. Clonar repositorio
```bash
git clone https://github.com/DPlacito/todo-app-frontend.git
```
2. Instalar dependencias
```bash
npm install
```
3. Configurar vairables de entorno
```bash
cp src/environments/environment.example.ts src/environments/environment.ts
```
4. Ejecutar y abrir navegor
```bash
ng serve -o
```
## Funcionalidades Principales
	•	Registro y login de usuarios
	•	Autenticación mediante JWT
    •	Vistas para ver, añadir, editar, eliminar tareas
	•	Protección de rutas
	•	Consumo de API REST
	•	Lazy Loading de vistas y funcionalidades
	•	Interceptor automático de autenticación
