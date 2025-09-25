import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Singledata.css";

const Singledata = () => {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get("http://localhost:7600/api/User");
        const found = data.find((u: any) => u._id === id);
        setUser(found || null);
      } catch (error) {
        console.error("Error loading user:", error);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  if (!user) return <p>Loading user...</p>;

  return (
    <div className="singledata-container">
      <div style={{ padding: "2rem" }}>
        <h2 className="user-card">User Details</h2>
        <p className="user-one">
          <strong>First Name:</strong> {user.firstName}
        </p>
        <p className="user-one">
          <strong>Last Name:</strong> {user.lastName}
        </p>
        <p className="user-one">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="user-one">
          <strong>Phone Number:</strong> {user.phoneNumber}
        </p>
        <p className="user-one">
          <strong>Role:</strong> {user.role}
        </p>

        <div className="click">
          <button onClick={() => navigate("/Alldata")}>← Back</button>
        </div>

        <div className="click">
          <button onClick={() => navigate(`/Updateprofile/${user._id}`)}>
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Singledata;
