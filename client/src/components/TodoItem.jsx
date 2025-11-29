import { useState } from "react";

export default function TodoItem({ todo, toggleTodo, deleteTodo, updateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    if (!text.trim()) return;
    updateTodo(todo._id, text);
    setIsEditing(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex justify-between items-center bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg transition hover:scale-[1.01]">
      {isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          onBlur={handleSave}
          className="flex-grow border border-gray-300 rounded-lg px-2 py-1 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          onClick={() => toggleTodo(todo._id, !todo.completed)}
          className={`cursor-pointer text-lg select-none ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.text}
        </span>
      )}

      <button
        onClick={() => deleteTodo(todo._id)}
        className="text-red-500 hover:text-red-700 ml-2"
      >
        ✖
      </button>
    </div>
  );
}
