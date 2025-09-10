import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span style={{ textDecoration: todo.done ? "line-through" : "none", marginLeft: "8px" }}>
          {todo.text}
        </span>
      </label>
      <button onClick={() => onDelete(todo.id)} style={{ color: "red" }}>X</button>
    </li>
  );
}
