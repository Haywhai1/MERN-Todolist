// src/hooks/useTodos.js
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [saveStatus, setSaveStatus] = useState("idle");
  const [undoData, setUndoData] = useState(null);

  // Fetch todos
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/todos");
        const sorted = res.data.sort((a, b) => a.position - b.position);
        setTodos(sorted);
      } catch (_err) {
        console.error(_err);
        toast.error("Failed to load todos");
      }
    };
    fetchTodos();
  }, []);

  const setTemporaryStatus = (status, timeout = 800) => {
    setSaveStatus(status);
    setTimeout(() => setSaveStatus("idle"), timeout);
  };

  const addTodo = async (text) => {
    if (!text.trim()) return;

    setSaveStatus("saving");
    try {
      const res = await axios.post("http://localhost:5000/api/todos", { text });
      setTodos([...todos, res.data]);
      toast.success("Todo added!");
      setTemporaryStatus("saved");
    } catch (_err) {
      console.error(_err);
      toast.error("Failed to add todo");
      setTemporaryStatus("error", 1500);
    }
  };

  const toggleTodo = async (id, completed) => {
    const previous = [...todos];
    setSaveStatus("saving");
    setTodos(todos.map((t) => (t._id === id ? { ...t, completed } : t)));

    try {
      await axios.put(`http://localhost:5000/api/todos/${id}`, { completed });
      toast.success("Updated!");
      setTemporaryStatus("saved");
    } catch (_err) {
      console.error(_err);
      setTodos(previous);
      toast.error("Failed to update todo");
      setTemporaryStatus("error", 1500);
    }
  };

  const updateTodo = async (id, newText) => {
    const previous = [...todos];
    setSaveStatus("saving");
    setTodos(todos.map((t) => (t._id === id ? { ...t, text: newText } : t)));

    try {
      await axios.put(`http://localhost:5000/api/todos/${id}`, { text: newText });
      toast.success("Saved!");
      setTemporaryStatus("saved");
    } catch (_err) {
      console.error(_err);
      setTodos(previous);
      toast.error("Failed to save changes");
      setTemporaryStatus("error", 1500);
    }
  };

  const deleteTodo = (id) => {
    const previous = [...todos];
    const deletedTodo = todos.find((t) => t._id === id);

    setTodos(todos.filter((t) => t._id !== id));
    setSaveStatus("saving");
    toast("Todo deleted", { icon: "🗑" });

    const timer = setTimeout(async () => {
      try {
        await axios.delete(`http://localhost:5000/api/todos/${id}`);
        setTemporaryStatus("saved");
      } catch (_err) {
        console.error(_err);
        setTodos(previous);
        toast.error("Delete failed — restored");
        setTemporaryStatus("error", 1500);
      }
      setUndoData(null);
    }, 5000);

    setUndoData({ todo: deletedTodo, timer });
  };

  const undoDelete = () => {
    if (!undoData) return;

    clearTimeout(undoData.timer);
    setTodos((prev) => [...prev, undoData.todo]);
    toast.success("Delete undone");
    setUndoData(null);
    setTemporaryStatus("saved");
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    undoDelete,
    undoData,
    saveStatus,
    setTodos,
  };
}
