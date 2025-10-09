import { useState, useEffect } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import FollowUpsDashboard from "./FollowUpsDashboard";

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);  // Track authentication status
  const navigate = useNavigate();


 // Check if the user is authenticated
  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      setIsAuthenticated(true);
      fetchProtectedData();  // Fetch protected data if authenticated
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  // Fetch protected data after confirming authentication
  const fetchProtectedData = async () => {
    try {
      const res = await api.get("/api/protected/");
      setMessage(res.data.message);  // Set message on success
    } catch (err) {
      setMessage("Failed to fetch protected data");
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate('/');
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      {isAuthenticated ? (
        // If authenticated, show FollowUpsDashboard
        <FollowUpsDashboard />
      ) : (
        // If not authenticated, show error message
        <div>
          <p>{message || "You are not logged in."}</p>
        </div>
      )}
      <button onClick={handleLogout}>Logout</button> {/* Add logout button */}
    </div>
  );
}