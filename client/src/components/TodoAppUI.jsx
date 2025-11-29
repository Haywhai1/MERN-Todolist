// src/components/TodoAppUI.jsx
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import SaveIndicator from "./SaveIndicator";
import UndoDelete from "./UndoDelete";
import { Toaster } from "react-hot-toast";

export default function TodoAppUI({
  filteredTodos,
  addTodo,
  toggleTodo,
  updateTodo,
  deleteTodo,
  undoDelete,
  undoData,
  saveStatus,
  setTodos,
  filter,
  setFilter,
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <Toaster position="bottom-center" />

      <SaveIndicator status={saveStatus} />
      <UndoDelete undoData={undoData} onUndo={undoDelete} />

      <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Todo List
        </h1>

        {/* Filters */}
        <div className="flex gap-2 justify-center mb-4">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <TodoInput addTodo={addTodo} />
        <TodoList
          todos={filteredTodos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
          setTodos={setTodos}
        />
      </div>
    </div>
  );
}
