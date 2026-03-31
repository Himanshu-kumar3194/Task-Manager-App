import API from "../api/api";

export default function TaskItem({ task, refresh }) {
  const toggle = async () => {
    await API.put(`/tasks/${task.id}`, {
      completed: !task.completed,
    });
    refresh();
  };

  const remove = async () => {
    await API.delete(`/tasks/${task.id}`);
    refresh();
  };

  //  Date format
  const date = new Date(task.created_at);
  const day = date.toLocaleDateString("en-IN", { weekday: "long" });
  const fullDate = date.toLocaleDateString();
  const time = date.toLocaleTimeString();

  return (
    <div className="card mb-2 p-3 d-flex justify-content-between align-items-center">
      
      {/* LEFT SIDE */}
      <div>
        <div
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            fontWeight: "bold",
          }}
        >
          {task.title}
        </div>

        <small className="text-muted">
          {day}, {fullDate} | {time}
        </small>
      </div>

      {/* RIGHT SIDE */}
      <div className="d-flex align-items-center gap-2">
        
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggle}
        />

        {/* Delete Button */}
        <button className="btn btn-danger btn-sm" onClick={remove}>
          Delete
        </button>

      </div>
    </div>
  );
}