# FireChat

FireChat es una aplicación web para conversar y organizar tareas desde un mismo lugar. Permite crear una cuenta, buscar personas, iniciar conversaciones, enviar mensajes y administrar tareas personales.

## Demo

Prueba la aplicación: **[firechat-js-2026.web.app](https://firechat-js-2026.web.app)**

## Capturas de pantalla

### Inicio

![Página de inicio de FireChat](docs/mockups/01-home.png)

### Inicio de sesión

![Formulario de inicio de sesión](docs/mockups/02-login.png)

### Chat

![Interfaz de conversaciones y mensajes](docs/mockups/03-chat.png)

### Tareas

![Sección de tareas](docs/mockups/04-tasks.png)

## Funciones

- Registro e inicio de sesión con correo electrónico y contraseña.
- Búsqueda de personas y conversaciones privadas.
- Envío y consulta de mensajes en las conversaciones.
- Creación y administración de tareas.
- Edición de la información del perfil.
- Diseño adaptable a pantallas de escritorio y móviles.

## Tecnologías

- React y TypeScript
- Vite
- Firebase Authentication, Cloud Firestore y Cloud Storage
- React Router y ReactFire
- Tailwind CSS
- React Hook Form y Zod

## Ejecutar el proyecto localmente

### Requisitos

- Node.js y npm
- Un proyecto de Firebase con Authentication, Cloud Firestore y Storage configurados

### Instalación

Clona este repositorio y entra en la carpeta del proyecto:

```bash
git clone https://github.com/abrahamsil626/React_firechat_1.git
cd React_firechat_1
```

Instala las dependencias:

```bash
npm install
```

En la raíz del proyecto, crea un archivo `.env.local` con la configuración de tu aplicación web de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

Puedes encontrar estos valores en la configuración de la aplicación web dentro de Firebase Console. No subas `.env.local` al repositorio.

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre en el navegador la dirección local que muestre Vite, normalmente `http://localhost:5173`.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor local de desarrollo. |
| `npm run build` | Comprueba los tipos de TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |

## Despliegue

El sitio está publicado en Firebase Hosting. Para generar la compilación de producción ejecuta:

```bash
npm run build
```

La configuración de Hosting publica el contenido de `dist/`.
