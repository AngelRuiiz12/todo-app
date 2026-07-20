# 🚀 ToDo App
    
Una aplicación de gestión de tareas diseñada con un enfoque en código limpio, arquitectura escalable y una experiencia de usuario (UX) fluida y premium. 

Este proyecto demuestra la integración completa entre un backend moderno en Python y un frontend reactivo, sin depender de librerías de estilos externas para mantener un control absoluto sobre el diseño.

## 🛠️ Stack Tecnológico

**Frontend:**
- **React (Vite):** Interfaz de usuario dinámica basada en componentes.
- **CSS Vanilla (Modules):** Sistema de diseño propio utilizando variables CSS (Custom Properties) para un Dark Mode moderno y elegante, asegurando que los estilos estén aislados por componente (CSS Modules).
- **Hooks de React:** Uso intensivo de `useState` y `useEffect` para el manejo del estado global y el renderizado condicional.

**Backend:**
- **Python (FastAPI):** API RESTful ultrarrápida.
- **SQLAlchemy 2.0:** ORM para la gestión y seguridad de las consultas a la base de datos.
- **Pydantic:** Validación de datos estricta entre el cliente y el servidor.
- **SQLite:** Base de datos relacional ligera.

## ✨ Funcionalidades Destacadas

- **CRUD Completo:** Creación, lectura, actualización (estado y texto) y eliminación de tareas.
- **Separación de Responsabilidades:** Lógica de llamadas a la API extraída a un servicio (`api.js`) para mantener los componentes visuales "tontos" y reutilizables.
- **UX Avanzada:** 
    - Barra de progreso dinámica que calcula el estado de las tareas en tiempo real sin saturar la memoria.
    - Micro-animaciones en botones y tarjetas para una sensación táctil.
    - Renderizado condicional para la edición inline de tareas.

## ⚙️ Cómo ejecutar el proyecto en local

### 1. Iniciar el Backend (Python)
Este proyecto utiliza `uv` para una gestión de dependencias ultrarrápida.

```bash
cd backend
uv venv
# Activar entorno (Windows): .venv\Scripts\activate
# Activar entorno (Mac/Linux): source .venv/bin/activate
uv pip install -r requirements.txt
uvicorn main:app --reload
```

### 2. Iniciar el Frontend (React)

Abre una nueva terminal:

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en http://localhost:5173.

