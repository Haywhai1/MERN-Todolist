import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  position: { type: Number, default: 0 }, // new field for ordering
});

export default mongoose.model("Todo", todoSchema);
