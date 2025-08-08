// Ce composant est utiliser pour ajouter une nouvelle tâche
import { useState } from "react";
import styles from "./TaskInput.module.css";

export const TaskInput = ({ addTask }) => {
  const [taskTitle, setTaskTitle] = useState("");

  const handleInputChange = (e) => {
    setTaskTitle(e.target.value);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (taskTitle.trim() && taskTitle.length >= 3) {
      addTask(taskTitle);
      setTaskTitle("");
    } else {
      alert("Veuillez saisir un titre valide 😊");
    }
  };

  return (
    <div className={`box ${styles.element}`}>
      <h2 className={styles.title}>🎯 Ajoute ta prochaine tâche</h2>
      <form className={styles.container} onSubmit={handleAddTask}>
        <input
          type="text"
          className={styles.input}
          placeholder="Indiquez un titre de tâche explicite"
          onChange={handleInputChange}
          value={taskTitle}
          required
        />

        <button className="button-primary" type="submit">
          Ajouter
        </button>
      </form>
    </div>
  );
};
