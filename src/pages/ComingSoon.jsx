// src/pages/ComingSoon.jsx
import React from "react";
import Navbar from "../components/Navbar";

const ComingSoon = () => {
  return (
    <div>
      {/* Navbar with Logout */}
      <Navbar showLogout={true} />

      <div
        style={{
          height: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
          🚧 We are working on it!
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#555" }}>
          This feature is coming soon. Stay tuned for updates!
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;
