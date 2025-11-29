import TodoItem from "./TodoItem";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import axios from "axios";

export default function TodoList({ todos, toggleTodo, deleteTodo, updateTodo, setTodos }) {
  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const newTodos = Array.from(todos);
    const [moved] = newTodos.splice(result.source.index, 1);
    newTodos.splice(result.destination.index, 0, moved);

    setTodos(newTodos);

    try {
      await axios.put("http://localhost:5000/api/todos/reorder", {
        orderedIds: newTodos.map((t) => t._id),
      });
    } catch (err) {
      console.error("Failed to save order:", err);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="todos">
        {(provided) => (
          <ul
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-3"
          >
            {todos.map((todo, index) => (
              <Draggable key={todo._id} draggableId={todo._id} index={index}>
                {(provided, snapshot) => (
                  <li
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`transition ${
                      snapshot.isDragging ? "bg-blue-100" : ""
                    }`}
                  >
                    <TodoItem
                      todo={todo}
                      toggleTodo={toggleTodo}
                      deleteTodo={deleteTodo}
                      updateTodo={updateTodo}
                    />
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
