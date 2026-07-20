import { useState } from "react";
import styles from "./TaskForm.module.css";

export function TaskForm({ onAdd }) {
  // useState crea una variable 'title' y una función para actualizarla 'setTitle'
  // El valor inicial es un string vacío ''
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Si el título está vacío (quitando espacios), no hacemos nada
    if (title.trim() === "") return;

    // Llamamos a la función que nos pasaron, enviando el texto
    onAdd({ title });

    // Limpiamos el input para poder escribir la siguiente tarea
    setTitle("");
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="¿Qué necesitas hacer hoy?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="submit"
        className={styles.submitButton}
        disabled={title.trim() === ""} // Deshabilita el botón si no hay texto
      >
        Añadir
      </button>
    </form>
  );
}
