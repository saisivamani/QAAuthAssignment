import { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (email === "existing@test.com") {
      setError("Email already exists");
      setSuccess("");
    } else {
      setSuccess("Registration successful");
      setError("");
    }
  };

  return (
  <div className="container">
    <div className="card">
      <h2>Register</h2>

      <input id="name" placeholder="Name" />
      <input
        id="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input id="password" type="password" placeholder="Password" />
      <input
        id="confirmPassword"
        type="password"
        placeholder="Confirm Password"
      />

      <button id="register" onClick={handleRegister}>
        Register
      </button>

      {success && <p className="success">{success}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  </div>
);

}

export default Register;
