import { useEffect, useState } from "react";
import API from "../api/api";
import TaskItem from "./TaskItem";

export default function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");

      // latest task on top
      const sortedTasks = res.data.sort((a, b) => b.id - a.id);

      setTasks(sortedTasks);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  return (
    <div>
      {/* Loading */}
      {loading && (
        <p className="text-center text-muted">Loading tasks...</p>
      )}

      {/*  Error */}
      {error && (
        <p className="text-center text-danger">{error}</p>
      )}

      {/* Empty State */}
      {!loading && tasks.length === 0 && (
        <p className="text-center text-muted">No tasks yet 🚀</p>
      )}

      {/* Task List */}
      {!loading &&
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            refresh={fetchTasks}
          />
        ))}
    </div>
  );
}