import { useState } from "react";
import API from "../api/api";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    await API.post("/signup", { username, password });
    alert("Signup successful! Now login.");
  };

  return (
    <form onSubmit={handleSignup}>
      <input
        className="form-control mb-2"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="form-control mb-3"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="btn btn-primary w-100">Signup</button>
    </form>
  );
}