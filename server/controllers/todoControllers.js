import Todo from "../models/Todos.js";

// GET all todos
export const getTodos = async (req, res) => {
  const todos = await Todo.find().sort({ position: 1 });
  res.json(todos);
};


// CREATE todo
export const createTodo = async (req, res) => {
  try {
    const count = await Todo.countDocuments(); // get current total
    const todo = new Todo({ text: req.body.text, position: count });
    const saved = await todo.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// UPDATE todo (toggle)
export const updateTodo = async (req, res) => {
  try {
    const { text, completed } = req.body;

    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { 
        ...(text !== undefined && { text }),
        ...(completed !== undefined && { completed })
      },
      { new: true } // return the updated document
    );

    if (!updated) return res.status(404).json({ message: "Todo not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE todo
export const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};

// Update order of todos
export const updateOrder = async (req, res) => {
  try {
    const { orderedIds } = req.body;

    // Update all positions in parallel (much faster)
    await Promise.all(
      orderedIds.map((id, index) =>
        Todo.findByIdAndUpdate(id, { position: index })
      )
    );

    // Return the updated, sorted list
    const todos = await Todo.find().sort({ position: 1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


