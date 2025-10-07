import { useState, useEffect } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    const fetchProtected = async () => {
      try {
        const res = await api.get("/api/protected/");  // Access protected endpoint
        setMessage(res.data.message);
      } catch (err) {
        setMessage("Failed to fetch protected data");
        console.error(err);
      }
    };
    fetchProtected();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate('/');
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      <p>{message}</p>
      <button onClick={handleLogout}>Logout</button> {/* Add logout button */}
    </div>
  );
}