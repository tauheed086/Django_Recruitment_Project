import { useState, useEffect } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function FollowUpsDashboard() {
  const [followUps, setFollowUps] = useState([]);
  const [filter, setFilter] = useState("today"); 
  // const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadFollowUps = async () => {
  try{
    const data = await api.get(`/api/followups/?filter=${filter}`);
    setFollowUps(data.data);
  }catch(err){
    console.log("Error fetching follow-ups", err);
  }  
  };
  // Load follow-ups when the component is mounted or filter changes
  useEffect(() => {
    loadFollowUps();
  }, [filter]);


  const handleAction = async (id, action) => {
    try{
      const payload = { action };  // Prepare payload with action
      if (action === 'snooze') {
        const minutes = prompt("How many minutes to snooze?");
        payload.minutes = minutes;  // Add snooze time to payload
      } else if (action === 'reschedule') {
        const newDueDate = prompt("Enter new due date (YYYY-MM-DD HH:mm):");
        payload.new_due_at = newDueDate;  // Add reschedule time to payload
      }
      await api.patch(`/api/followups/${id}/`, payload);  // Update follow-up
      loadFollowUps();
    }catch (err) {
      console.error("Failed to update follow-up", err);
    }
  }


  return(
    <div style={{ padding: "2rem" }}>
      <h1>Follow-Ups ({filter})</h1>
      {/* Filter for follow-ups */}
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="today">Today</option>
        <option value="overdue">Overdue</option>
        <option value="upcoming">Upcoming</option>
        <option value="all">All</option>
      </select>

      {/* Display list of follow-ups */}
      <ul>
        {followUps.map((fu) => (
          <li key={fu.id} style={{ margin: "1rem 0" }}>
            <b>Candidate:</b> {fu.candidate_id} | <b>Note:</b> {fu.note} | <b>Status:</b> {fu.status}
            <br />
            <button onClick={() => handleAction(fu.id, "done")}>Mark as Done</button>
            <button onClick={() => handleAction(fu.id, "snooze")}>Snooze</button>
            <button onClick={() => handleAction(fu.id, "reschedule")}>Reschedule</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

