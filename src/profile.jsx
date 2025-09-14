import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "./store";
import { useNavigate } from "react-router-dom";

function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <button onClick={handleLogout} style={{ padding: 8, marginTop: 10 }}>
        Logout
      </button>
    </div>
  );
}

export default Profile;
