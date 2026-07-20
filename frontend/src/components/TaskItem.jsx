import { useState } from "react";
import styles from "./TaskItem.module.css";

export function TaskItem({ task, onToggle, onDelete, onEdit }) {
  // Estado para saber si estamos en "Modo Edición"
  const [isEditing, setIsEditing] = useState(false);
  // Estado para guardar temporalmente lo que el usuario escribe al editar
  const [editTitle, setEditTitle] = useState(task.title);

  // Función que se ejecuta al darle al botón "Guardar"
  const handleSave = () => {
    if (editTitle.trim() === "") return;
    onEdit(task.id, editTitle); // Llama a la API para guardar
    setIsEditing(false); // Apaga el modo edición
  };

  return (
    <div className={styles.taskCard}>
      {/* RENDERIZADO CONDICIONAL: Si isEditing es true... */}
      {isEditing ? (
        <>
          {/* MODO EDICIÓN */}
          <input
            type="text"
            className={styles.editInput}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus // Pone el cursor en el input automáticamente
          />
          <div className={styles.actions}>
            <button className={styles.editButton} onClick={handleSave}>
              Guardar
            </button>
            <button
              className={styles.deleteButton}
              onClick={() => {
                setIsEditing(false); // Botón cancelar
                setEditTitle(task.title); // Resetea el texto
              }}
            >
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <>
          {/* MODO LECTURA NORMAL */}
          <div className={styles.taskInfo}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={task.completed}
              onChange={() => onToggle(task.id, !task.completed)}
            />
            <span
              className={`${styles.taskTitle} ${task.completed ? styles.completedText : ""}`}
            >
              {task.title}
            </span>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.editButton}
              onClick={() => setIsEditing(true)}
              disabled={task.completed}
            >
              Editar
            </button>
            <button
              className={styles.deleteButton}
              onClick={() => onDelete(task.id)}
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
