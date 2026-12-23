import { useEffect, useState } from "react";
import styles from "./App.module.css";

const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTodos() {
      try {
        const response = await fetch(TODOS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Не удалось загрузить список дел");
        }

        const data = await response.json();

        setTodos(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadTodos();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1>Мои задачи</h1>
            <p>Список дел из JSONPlaceholder</p>
          </div>

          <span className={styles.counter}>{todos.length} дел</span>
        </header>

        {isLoading && <p className={styles.message}>Загрузка задач...</p>}

        {error && <p className={styles.error}>{error}</p>}

        {!isLoading && !error && (
          <ul className={styles.list}>
            {todos.map((todo) => (
              <li key={todo.id} className={styles.item}>
                <span
                  className={
                    todo.completed ? styles.completedIcon : styles.pendingIcon
                  }
                >
                  {todo.completed ? "✓" : "○"}
                </span>

                <span
                  className={
                    todo.completed ? styles.completedText : styles.taskText
                  }
                >
                  {todo.title}
                </span>

                <span className={styles.taskId}>#{todo.id}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
