import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AllProject.css";

interface Project {
  _id: string;
  projectTitle: string;
  assignedTo: string;
  description: string;
  startDate: string;
  endDate: string;
}

export default function AllProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const response = await axios.get("http://localhost:7600/api/Task");
        setProjects(response.data);
      } catch (error: any) {
        setErrorMsg("❌ Failed to load projects.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="projects-list-container">
      <h1>All Projects</h1>

      

      {loading && <p>Loading projects...</p>}
      {errorMsg && <p className="error-msg">{errorMsg}</p>}

      {projects.length === 0 && !loading && (
        <p>No projects found. Add one!</p>
      )}

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project._id}>
            <h3>{project.projectTitle}</h3>
            <p>
              <strong>Assigned To:</strong> {project.assignedTo}
            </p>
            <p>{project.description}</p>
            <p>
              <strong>Start:</strong>{" "}
              {new Date(project.startDate).toLocaleDateString()}
            </p>
            <p>
              <strong>End:</strong>{" "}
              {new Date(project.endDate).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      <button onClick={() => navigate("/")}>⬅ Back to Add Project</button>
    </div>
  );
}
