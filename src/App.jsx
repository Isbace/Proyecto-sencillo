import { useState } from 'react';
import './App.css';
import  useLocalStorage  from './useLocalStorage';

export default function App() {
  const [todos, setTodos] = useLocalStorage("todos", [
    { id: 1, text: "Comprar café", completed: false },
    { id: 2, text: "Enviar correo pendiente", completed: true },
    { id: 3, text: "Hacer ejercicio", completed: true }
  ]);

  const [text, setText] = useState("");
  const [showCompleted, setShowCompleted] = useState(true);

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setText("");
  }

  function toggleComplete(id) {
    setTodos(
      todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }

  const activeTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

const renderTodoItem = (todo) => (
  <div key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
    <span className="todo-text">{todo.text}</span>

    <div className="todo-actions">
      <input 
        type="checkbox" 
        checked={todo.completed} 
        onChange={() => toggleComplete(todo.id)}
      />
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>x</button>
    </div>
  </div>
);


  return (
    <div className="app-container">
      <h1>Daily TODO</h1>

      <form onSubmit={addTodo} className="todo-form">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button>Añadir</button>
      </form>

      {/* Tareas activas */}
      {activeTodos.length > 0 && activeTodos.map(renderTodoItem)}

      {/* Sección de completadas */}
      {completedTodos.length > 0 && (
        <div className="completed-section">
          <button
            className="toggle-btn"
            onClick={() => setShowCompleted(!showCompleted)}
          >
            {showCompleted ? "Ocultar completadas" : "Mostrar completadas"}
          </button>

          {showCompleted && completedTodos.map(renderTodoItem)}
        </div>
      )}
    </div>
  );
}
