import { useState } from "react";
import api, { setAccessToken } from "../utils/api";  // Ensure `setAccessToken` is imported
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Sending username and password to obtain JWT token
      const response = await api.post("/api/token/", { username, password });

      // Store the access token
      setAccessToken(response.data.access);

      // Navigate to the dashboard after successful login
      navigate("/dashboard");
    } catch (err) {
      // If login fails, show error
      setError("Invalid credentials");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
