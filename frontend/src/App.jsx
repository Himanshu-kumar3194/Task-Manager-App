import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  // 🔁 persist login
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(savedUser);
  }, []);

  const triggerRefresh = () => {
    setRefresh((prev) => !prev);
  };

  // 🔐 Auth Screen
  if (!user) {
    return (
      <div
        className="container mt-5"
        style={{
          maxWidth: "400px",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 className="text-center mb-3">Welcome 👋</h2>
        <p className="text-center text-muted mb-3">
          {isLogin ? "Login to continue" : "Create your account"}
        </p>

        {/* 🔁 Toggle Buttons */}
        <div className="d-flex mb-4">
          <button
            className={`btn w-50 ${
              isLogin ? "btn-success" : "btn-outline-success"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`btn w-50 ${
              !isLogin ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {/* 🔄 Switch Form */}
        {isLogin ? (
          <Login
            setUser={(id) => {
              localStorage.setItem("user", id);
              setUser(id);
            }}
          />
        ) : (
          <Signup />
        )}
      </div>
    );
  }

  // ✅ Main App
  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Task Manager</h2>

        {/* 🔓 Logout */}
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => {
            localStorage.removeItem("user");
            setUser(null);
          }}
        >
          Logout
        </button>
      </div>

      <p className="text-muted text-center">
        Manage your tasks efficiently 🚀
      </p>

      <TaskForm refresh={triggerRefresh} />
      <TaskList refresh={refresh} />
    </div>
  );
}

export default App;