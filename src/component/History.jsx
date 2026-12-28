import { useEffect, useState } from "react";
import API from "../api";

function History() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.log("History error:", error);
    }
  };

  return (
    <div className="page">
      <h2>Task History</h2>

      {tasks.length === 0 ? (
        <p>No task history available.</p>
      ) : (
        tasks.map((task) => (
          <div className="document-card" key={task.task_id}>
            <h4>{task.question}</h4>

            <p>Status: {task.status}</p>

            <p>Feedback: {task.feedback || "No feedback"}</p>

            <small>{task.created}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default History;