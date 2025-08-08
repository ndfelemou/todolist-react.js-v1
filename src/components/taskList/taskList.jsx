// Ce composant est utilisé pour afficher la liste des tâches
import { TaskItem } from "../taskItem/taskItem";
import styles from "./TaskList.module.css";

export const TaskList = ({
  tasksList,
  incompletedTasks,
  editTask,
  deleteTask,
}) => {
  const taskList = tasksList.map((task) => (
    <TaskItem
      key={task.id}
      task={task}
      editTask={editTask}
      deleteTask={deleteTask}
    />
  ));

  if (taskList && taskList.length > 0) {
    return (
      <div className="box">
        <h2 className={styles.title}>
          {incompletedTasks > 0 && (
            <>
              <i className="bi bi-clipboard-check"></i>&nbsp; Il vous reste
              encore <span className="important">{incompletedTasks}</span>{" "}
              tâches à accomplir !
            </>
          )}

          {incompletedTasks === 0 && (
            <>🤝 Génial, vous avez accompli toutes les tâches !</>
          )}
        </h2>

        {tasksList && TaskList.length > 0 && (
          <ul className={styles.container}>{taskList}</ul>
        )}
      </div>
    );
  }

  return (
    <div className="box">
      <h2 className={styles.emptyState}>
        👋 Salut, Vous n'avez rien à faire ! Profitez de votre temps libre !
      </h2>
    </div>
  );
};
