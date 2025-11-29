import { useState } from "react";
import useTodos from "./hooks/useTodos.js";
import TodoAppUI from "./components/TodoAppUI.jsx";

function App() {
  const {
    todos,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    undoDelete,
    undoData,
    saveStatus,
    setTodos,
  } = useTodos();

  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((t) => {
    if (filter === "all") return true;
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <TodoAppUI
      filteredTodos={filteredTodos}
      addTodo={addTodo}
      toggleTodo={toggleTodo}
      updateTodo={updateTodo}
      deleteTodo={deleteTodo}
      undoDelete={undoDelete}
      undoData={undoData}
      saveStatus={saveStatus}
      setTodos={setTodos}
      filter={filter}
      setFilter={setFilter}
    />
  );
}

export default App;
