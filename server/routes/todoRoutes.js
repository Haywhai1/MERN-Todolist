import express from "express";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  updateOrder
} from "../controllers/todoControllers.js";

const router = express.Router();

router.put("/reorder", updateOrder);  // must be first
router.get("/", getTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);


export default router;
