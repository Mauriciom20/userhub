# 🧠 UserHub

Aplicación desarrollada en **Angular** que permite listar usuarios obtenidos desde la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/users).  
Incluye un **interceptor HTTP** personalizado y **pipes** creados a medida para manipular y filtrar los datos mostrados en pantalla.

---

## 🚀 Características principales

✅ **Listado dinámico de usuarios** con información de nombre, correo, empresa y ciudad.  
✅ **Campo de búsqueda** que permite filtrar los usuarios por ciudad usando un pipe personalizado.  
✅ **Interceptor HTTP** que:
- Agrega un header personalizado `X-App-Name: UserHub` a cada solicitud.
- Muestra mensajes en consola antes y después de cada petición:
  - ⏳ *“Enviando solicitud HTTP...”*
  - ✅ *“Respuesta recibida”*
- Maneja globalmente errores HTTP 404 y 500, mostrando mensajes amigables en consola.

✅ **Pipes personalizados:**
1. **CapitalizeNamePipe:** transforma nombres completos a formato capitalizado.  
   Ejemplo: `juan pérez` → `Juan Pérez`
2. **FilterByCityPipe:** filtra los usuarios según la ciudad ingresada en el campo de búsqueda.

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.15.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## 🏗️ Estructura del proyecto

src/
├── app/
│ ├── components/
│ │ └── user-list/
│ │ ├── user-list.component.ts
│ │ ├── user-list.component.html
│ │ └── user-list.component.css
│ ├── interceptors/
│ │ └── app.interceptor.ts
│ ├── pipes/
│ │ ├── capitalize-name.pipe.ts
│ │ └── filter-by-city.pipe.ts
│ ├── services/
│ │ └── user.service.ts
│ ├── app.module.ts
│ └── app.component.html
└── assets/

---

## ⚙️ Instalación y ejecución

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/tuusuario/userhub.git
   cd userhub

2. **Instalar dependencias**

npm install

3. **Ejecutar el servidor de desarrollo**

ng serve


4. **Abrir en el navegador**

http://localhost:4200

🧩 **Explicación técnica**
🔹 Interceptor: AppInterceptor

- Se inyecta globalmente a través del módulo principal (app.module.ts).

- Añade un header X-App-Name a todas las peticiones HTTP.

- Utiliza RxJS (tap, catchError) para mostrar logs y capturar errores.

- Ejemplo de mensajes en consola:

⏳ Enviando solicitud HTTP...
✅ Respuesta recibida
❌ Error 404: Recurso no encontrado

🔹 **Pipe 1: CapitalizeNamePipe**

- Convierte el nombre completo en formato capitalizado.

- Implementación:

transform(value: string): string {
  return value
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

🔹 **Pipe 2: FilterByCityPipe**

- Filtra la lista de usuarios según el texto ingresado en el campo de búsqueda.

- Implementación:

transform(users: any[], city: string): any[] {
  if (!users || !city) return users;
  return users.filter(u =>
    u.address.city.toLowerCase().includes(city.toLowerCase())
  );
}

🖥️ **Interfaz de usuario**

El componente principal muestra los usuarios en tarjetas con el siguiente formato:

┌──────────────────────────────┐
│ 👤 Juan Pérez                │
│ 📍 Ciudad: South Christy     │
│ 📧 Email: juan@correo.com    │
│ 🏢 Empresa: Romaguera-Crona  │
└──────────────────────────────┘

**Campo de búsqueda**

Permite filtrar en tiempo real por ciudad mediante el pipe filterByCity.

<input
  type="text"
  placeholder="Filtrar por ciudad..."
  [(ngModel)]="searchCity"
/>

## 📸 Capturas de pantalla

A continuación, se presentan las capturas que evidencian el correcto funcionamiento de la aplicación **UserHub**, incluyendo el uso del interceptor HTTP, los pipes personalizados y el modo oscuro manual.

---

### 🏠 Vista general (modo claro)
Muestra la interfaz principal de la aplicación con el listado completo de usuarios obtenidos desde la API pública, el campo de filtrado por ciudad y el botón de cambio de tema.

![Vista general de UserHub en modo claro](src/assets/screenshots/screenshot-home-light.png)

---

### 🌗 Modo oscuro activado
Visualización del mismo listado con el **modo oscuro** habilitado.  
Se observa el cambio de colores en fondo, texto y tarjetas, aplicando la clase `dark-mode` al documento y conservando la preferencia en `localStorage`.

![Vista en modo oscuro](src/assets/screenshots/screenshot-dark-mode.png)

---

### 🔍 Filtrado por ciudad
Ejemplo del **pipe personalizado `filterByCity`** en acción, mostrando únicamente los usuarios que pertenecen a la ciudad especificada en el campo de búsqueda.

![Filtro por ciudad](src/assets/screenshots/screenshot-filter-city.png)

---

### 🧠 Interceptor HTTP en acción
Captura de la **consola del navegador**, evidenciando el funcionamiento del interceptor que agrega el header personalizado y muestra los mensajes de registro antes y después de cada petición HTTP:

![Consola mostrando los mensajes del interceptor](src/assets/screenshots/screenshot-interceptor-console.png)

🧑‍💻 **Tecnologías utilizadas**

Angular 18+

TypeScript

RxJS

Bootstrap 5 (opcional para estilos)

API pública: JSONPlaceholder

✍️ **Autor**

Mauricio Morales Vidal
📧 morales.vidal2001@gmail.com

SENA Centro de Comercio y Turismo, Armenia (Quindío)
Técnologo en Analisis y Desarrollo de Software 
Ficha: 2952663

📄 **Licencia**

Este proyecto se distribuye bajo la licencia MIT, de libre uso para fines educativos y de aprendizaje.