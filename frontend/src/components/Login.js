import React, { useState } from "react";
import axios from "axios";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password
      });
      setUser(res.data.user); // login success, set user to show dashboard
    } catch (err) {
      setError(err.response?.data?.error || "Login failed"); // error message
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <input className="form-control mb-2" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn btn-primary" onClick={handleLogin}>Login</button>
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
}
