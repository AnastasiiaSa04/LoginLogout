import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Profile from "./profile";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;



