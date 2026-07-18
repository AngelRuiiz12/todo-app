### Plan de Acción del Backend
  1. Configuración del Entorno: Crear un entorno virtual e instalar las librerías necesarias.
  2. Estructura del Proyecto: Crear las carpetas y archivos base para tener un código ordenado.
  3. Configuración de la Base de Datos: Configurar la conexión a SQLite usando SQLAlchemy.
  4. Modelos de Base de Datos: Definir cómo se guardará una "Tarea" en la base de datos (nuestra tabla).
  5. Esquemas (Pydantic): Definir cómo recibimos y enviamos los datos desde y hacia el cliente (React).
  6. Operaciones CRUD: Escribir las funciones para Crear, Leer, Actualizar y Borrar tareas en la base de datos.
  7. Rutas (Endpoints) de la API: Conectar FastAPI con las operaciones CRUD para que respondan a peticiones web (GET, POST, PUT, DELETE).
  8. Configuración CORS: Permitir que nuestro futuro frontend en React pueda comunicarse con este backend por motivos de seguridad del navegador.
  