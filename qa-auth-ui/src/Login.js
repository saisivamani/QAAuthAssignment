import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "existing@test.com" && password === "StrongPass123") {
      localStorage.setItem("token", "fake-jwt-token");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
  <div className="container">
    <div className="card">
      <h2>Login</h2>

      <input
        id="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        id="password"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button id="login" onClick={handleLogin}>
        Login
      </button>

      {error && <p className="error">{error}</p>}
    </div>
  </div>
);

}

export default Login;
