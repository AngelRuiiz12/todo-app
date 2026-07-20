import { useState, useEffect } from "react";

import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";

import { getTasks, createTask, updateTask, deleteTask } from "./services/api";

import styles from "./App.module.css";

function App() {
  // Guardamos la lista de tareas. Inicia como un array vacío [].
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // useEffect se ejecuta automáticamente cuando la App se carga por primera vez
  useEffect(() => {
    fetchTasks();
  }, []);

  // Función para descargar tareas del backend
  const fetchTasks = async () => {
    setIsLoading(true);
    const data = await getTasks(); // Llama a nuestra función de api.js
    setTasks(data);
    setIsLoading(false);
  };

  // Función para añadir una tarea
  const handleAddTask = async (newTaskData) => {
    try {
      // 1. Pedir al backend que la guarde en la base de datos
      const createdTask = await createTask(newTaskData);

      // 2. Actualizar la pantalla sumando la nueva tarea a la lista que ya teníamos
      setTasks([...tasks, createdTask]);
    } catch (error) {
      alert(
        "Hubo un error al crear la tarea. Revisa que el backend esté encendido.",
      );
    }
  };

  // Función para marcar/desmarcar una tarea
  const handleToggleTask = async (id, isCompleted) => {
    try {
      // 1. Buscamos la tarea actual en nuestra memoria para obtener su título original
      const taskToUpdate = tasks.find((t) => t.id === id);

      // 2. Le enviamos TODO al backend (título, descripción y el nuevo estado)
      const updated = await updateTask(id, {
        title: taskToUpdate.title,
        completed: isCompleted,
      });

      // 3. Actualizamos la pantalla
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  // Función para editar el texto de una tarea
  const handleEditTask = async (id, newTitle) => {
    try {
      const taskToUpdate = tasks.find((t) => t.id === id);

      const updated = await updateTask(id, {
        title: newTitle,
        completed: taskToUpdate.completed,
      });

      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("Error al editar:", error);
    }
  };

  // Función para eliminar una tarea
  const handleDeleteTask = async (id) => {
    try {
      // 1. Pedir al backend que la borre
      await deleteTask(id);

      // 2. Actualizar la pantalla filtrando la lista para quitar la que borramos
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // Cálculos para la barra de progreso
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;

  const progressPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className={styles.appContainer}>
      {/* Encabezado */}
      <header className={styles.header}>
        <h1 className={styles.title}>ToDo App</h1>
        <p className={styles.subtitle}>Organiza tu día.</p>
      </header>

      {/* Panel de Estadísticas */}
      {totalTasks > 0 && (
        <div className={styles.statsContainer}>
          <div className={styles.statsHeader}>
            <span>Progreso diario</span>
            <span className={styles.statsText}>
              {completedTasks} de {totalTasks} completadas ({progressPercentage}
              %)
            </span>
          </div>
          <div className={styles.progressBarBackground}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Formulario */}
      <TaskForm onAdd={handleAddTask} />

      {/* Lista de Tareas */}
      <div className={styles.taskList}>
        {isLoading ? (
          <div className={styles.emptyState}>
            Cargando tareas desde Python... ⏳
          </div>
        ) : tasks.length === 0 ? (
          <div className={styles.emptyState}>¡No tienes tareas pendientes!</div>
        ) : (
          // Usamos .map para recorrer el array y por cada elemento, crear un componente TaskItem
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
