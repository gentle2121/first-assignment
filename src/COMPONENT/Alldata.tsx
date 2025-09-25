import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Alldata.css";

const Alldata = () => {
  const [viewResult, setViewResult] = useState<any[]>([]);
  const navigate = useNavigate();

  // Fetch all users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get("http://localhost:7600/api/User");
      setViewResult(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleNavigation = (id: string) => {
    navigate(`/Singledata/${id}`);
  };

  // Delete user
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:7600/api/User/${id}`);
      setViewResult(viewResult.filter((user) => user._id !== id)); // update UI without refresh
      alert("User deleted successfully!");
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="table-div">
      <h1 className="h1-table">DATA TABLE</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>PhoneNumber</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {viewResult.map((item) => (
            <tr key={item._id}>
              <td className="table-data">{item.firstName}</td>
              <td className="table-data">{item.lastName}</td>
              <td className="table-data">{item.phoneNumber}</td>
              <td className="table-data">{item.email}</td>
              <td className="table-data">{item.role}</td>
              <td className="table-data">
                <button onClick={() => handleNavigation(item._id)}>
                  View Details
                </button>{" "}
                <button
                  onClick={() => handleDelete(item._id)}
                  style={{ marginLeft: "0.5rem", background: "red", color: "white" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Alldata;
