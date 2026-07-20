# Plan de Desarrollo Frontend: Todo App (React + Vite)

Este documento contiene la hoja de ruta paso a paso para construir nuestro frontend. Iremos completando cada fase juntos.

## Fase 1: Arquitectura y Limpieza Inicial
- **Objetivo**: Preparar el lienzo en blanco. Vite nos da código por defecto que no necesitamos.
- **Conceptos**: Estructura de carpetas en React (`/components`, `/services`, `/hooks`), punto de entrada (`main.jsx`, `App.jsx`).

## Fase 2: Sistema de Diseño (CSS)
- **Objetivo**: Crear una base visual "Premium". No usaremos librerías externas de diseño; crearemos algo único con CSS puro.
- **Conceptos**: Variables CSS (Custom Properties), tipografía moderna (Google Fonts), colores (Dark Mode o paleta vibrante), reseteo de estilos.

## Fase 3: Conexión con el Backend (API Services)
- **Objetivo**: Enseñar a React cómo hablar con tu servidor FastAPI de Python.
- **Conceptos**: `fetch` API (o Axios), promesas (`async/await`), manejo de errores (bloques `try/catch`), CORS (que ya configuraste en tu backend).

## Fase 4: Creación de Componentes Base (UI)
- **Objetivo**: Construir las piezas de Lego de nuestra app (botones, inputs, contenedores) antes de armar la página completa.
- **Conceptos**: Props de React, componentes funcionales, encapsulamiento.

## Fase 5: Lógica y Estado (Custom Hooks)
- **Objetivo**: Manejar la información de las tareas (las que están cargando, la lista de tareas, errores).
- **Conceptos**: `useState`, `useEffect` (ciclo de vida), Custom Hooks (ej. `useTodos()`) para separar la lógica visual de la lógica de negocio.

## Fase 6: Ensamblaje Final (CRUD)
- **Objetivo**: Unir los componentes visuales con la lógica para poder Crear, Leer, Actualizar y Eliminar tareas.
- **Conceptos**: Renderizado de listas (`.map()`), manejo de eventos (`onClick`, `onSubmit`), flujos de datos unidireccionales.

## Fase 7: Pulido y Experiencia de Usuario (UX)
- **Objetivo**: Hacer que la app se sienta viva.
- **Conceptos**: Micro-animaciones en CSS (hover, transiciones), notificaciones de éxito/error (toasts), accesibilidad básica.
