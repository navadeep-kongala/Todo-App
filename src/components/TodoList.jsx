import { useState } from "react";

function TodoList({ todos, deleteTodo }) {
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (index) => {
    const newCompleted = [...completed];
    newCompleted[index] = !newCompleted[index];
    setCompleted(newCompleted);
  };

  return (
    <div>
      {todos.map((todo, index) => (
        <div key={index} style={{ margin: "10px" }}>
          
          <input
            type="checkbox"
            onChange={() => toggleComplete(index)}
          />

          <span
            style={{
              textDecoration: completed[index] ? "line-through" : "none"
            }}
          >
            {todo}
          </span>

          <button onClick={() => deleteTodo(index)}> ❌</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;