import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>📝 Todo Application</h1>
          <p>Manage your daily tasks efficiently</p>
        </header>

        <div className="form-section">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTodo}>Add Task</button>
        </div>

        <div className="stats">
          <span>Total Tasks: {todos.length}</span>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <div className="empty">
              No tasks available. Add a task!
            </div>
          ) : (
            todos.map((todo) => (
              <div className="todo-card" key={todo.id}>
                <div
                  className={`todo-text ${
                    todo.completed ? "completed" : ""
                  }`}
                  onClick={() => toggleComplete(todo.id)}
                >
                  {todo.text}
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;