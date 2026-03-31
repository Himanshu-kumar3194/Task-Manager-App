import { useState } from "react";
import API from "../api/api";

export default function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/tasks", { title });
    setTitle("");
    refresh(); 
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
      <input
        className="form-control"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
      />
      <button className="btn btn-primary">Add</button>
    </form>
  );
}