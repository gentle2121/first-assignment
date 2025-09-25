import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom"; 
import axios from "axios";
import "./Project.css";


export default function ProjectManager() {
  const navigate = useNavigate(); 
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const projectData = {
      projectTitle: title,
      assignedTo,
      description,
      startDate,
      endDate,
    };

    try {
      setLoading(true);

      await axios.post("http://localhost:7600/api/Task", projectData, {
        headers: { "Content-Type": "application/json" },
      });

      setSuccessMsg("✅ Project submitted successfully!");

      setTitle("");
      setAssignedTo("");
      setDescription("");
      setStartDate("");
      setEndDate("");
    } catch (error: any) {
      setErrorMsg(
        error?.response?.data?.message || "❌ Failed to submit project"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="project-container">
      <h1>Welcome!</h1>
      <p>Add New Project or See Existing Projects</p>

      {errorMsg && <div className="error-msg">{errorMsg}</div>}
      {successMsg && <div className="success-msg">{successMsg}</div>}

      <form className="project-form" onSubmit={handleSubmit}>
        <label>
          Project Title *
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          Assigned To *
          <input
            type="text"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            required
          />
        </label>

        <label>
          Description *
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <div className="date-fields">
          <label>
            Start Date *
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </label>
          <label>
            End Date *
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Project"}
        </button>
      </form>

      <button
        className="view-projects-btn"
        onClick={() => navigate("/Allproject")}
      >
        View All Projects
      </button>

      {/* New Auth Buttons */}
      <div className="auth-buttons-container">
        <button className="auth-btn login-btn" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="auth-btn signup-btn" onClick={() => navigate("/signup")}>
          Sign Up
        </button>
      </div>
    </div>
  );
}
