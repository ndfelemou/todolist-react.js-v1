// Ce composant est utilisé pour afficher le pied de page
import styles from "./Footer.module.css";

export const Footer = ({ completedTasks }) => {
  if (completedTasks) {
    return (
      <footer>
        <code className={styles.footer}>
          Avec TaskFlow tu as éliminté ({completedTasks}) tâche
          {completedTasks > 1 ? "s" : ""} aujourd'hui !
        </code>
        <div className={styles.footerContent}>
          <p>
            TaskFlow - Gérer vos tâches efficacement <br />
            <span className={styles.info}>
              <i className="bi bi-c-circle-fill"></i> 2025 TaskFlow. All rights
              reserved.
            </span>
          </p>
          <p>
            Made by : Nyankoye Daniel FELEMOU <br />
            <span className={styles.info}>
              With
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="red"
                style={{ width: "20px", height: "20px", alignItems: "center" }}
              >
                <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
              </svg>
              from Guinea Conakry
            </span>
          </p>
          <p>
            Version <br /> <span className={styles.info}>v.1.0.0</span>
          </p>
          <p></p>
          <p>
            Contact: <br />
            <span className={styles.info}>Tel : +224 627 15 25 66</span>
            <br />
            <span className={styles.info}>Email : ndfelemou@gmail.com</span>
          </p>
        </div>
      </footer>
    );
  }
  return (
    <div className={styles.footerContent2}>
      <p>
        TaskFlow - Gérer vos tâches efficacement <br />
        <span className={styles.info}>
          <i className="bi bi-c-circle-fill"></i> 2025 TaskFlow. All rights
          reserved.
        </span>
      </p>
      <p>
        Made by : Nyankoye Daniel FELEMOU <br />
        <span className={styles.info}>
          With
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="red"
            style={{ width: "20px", height: "20px", alignItems: "center" }}
          >
            <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
          </svg>
          from Guinea Conakry
        </span>
      </p>
      <p>
        Version <br /> <span className={styles.info}>v.1.0.0</span>
      </p>
      <p></p>
      <p>
        Contact: <br />
        <span className={styles.info}>Tel : +224 627 15 25 66</span>
        <br />
        <span className={styles.info}>Email : ndfelemou@gmail.com</span>
      </p>
    </div>
  );
};
