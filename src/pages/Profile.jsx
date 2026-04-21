import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data);
      } catch (err) {
        setError("Not authorized. Please login.");
        navigate("/signin");
      }
    };
    fetchProfile();
  }, []);

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}>
      <h2>My Profile</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user ? (
        <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "20px" }}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Member since:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Profile;