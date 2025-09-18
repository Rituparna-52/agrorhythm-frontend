// src/pages/Recommendations.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Recommendations() {
  const [soilType, setSoilType] = useState("Alluvial");
  const [season, setSeason] = useState("Kharif");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save form data (optional) if you want to use it later in Results.jsx
    const formData = { soilType, season, location, budget };
    localStorage.setItem("recommendationForm", JSON.stringify(formData));

    // Navigate to 5th page
    navigate("/results");
  };

  return (
    <div
      style={{
        fontFamily: "'Poppins', system-ui, sans-serif",
        background: "#f6fbf6",
        minHeight: "100vh",
      }}
    >
      <Navbar showLogout={true} />

      <main
        style={{
          maxWidth: 1000,
          margin: "36px auto",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: 12,
            padding: "36px 40px",
            boxShadow: "0 10px 30px rgba(12,24,16,0.06)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              fontSize: 34,
              marginBottom: 8,
              color: "#1b2430",
              fontWeight: 800,
            }}
          >
            Get AI-Powered Crop Recommendations
          </h1>
          <p
            style={{
              textAlign: "center",
              color: "#6b7280",
              marginBottom: 28,
            }}
          >
            Fill in the details below to find the best crops for your farm.
          </p>

          {/* form starts */}
          <form onSubmit={handleSubmit}>
            {/* Soil type */}
            <div style={{ marginBottom: 22 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Soil Type
              </label>
              <div style={{ display: "flex", gap: 14 }}>
                {[
                  { id: "Alluvial", emoji: "🌱" },
                  { id: "Sandy", emoji: "🏜️" },
                  { id: "Clay", emoji: "💧" },
                  { id: "Loam", emoji: "🌸" },
                ].map((s) => (
                  <div
                    key={s.id}
                    onClick={() => setSoilType(s.id)}
                    style={{
                      flex: 1,
                      padding: 18,
                      borderRadius: 10,
                      border:
                        soilType === s.id
                          ? "2px solid #9ae6b4"
                          : "1px solid #eee",
                      background:
                        soilType === s.id ? "#f0fff4" : "#fff",
                      cursor: "pointer",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 22 }}>{s.emoji}</div>
                    <div
                      style={{
                        marginTop: 8,
                        fontWeight: 600,
                      }}
                    >
                      {s.id}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Crop season */}
            <div style={{ marginBottom: 22 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Crop Season
              </label>
              <div style={{ display: "flex", gap: 12 }}>
                {["Kharif", "Rabi", "Zaid"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeason(s)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: 24,
                      border: "1px solid #ececec",
                      background:
                        season === s ? "#2ca94f" : "#fff",
                      color: season === s ? "#fff" : "#333",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Location
              </label>
              <div style={{ display: "flex", gap: 0 }}>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your State & District"
                  style={{
                    flex: 1,
                    padding: 12,
                    borderRadius: "8px 0 0 8px",
                    border: "1px solid #e6e6e6",
                    outline: "none",
                    fontSize: 14,
                  }}
                />
                <button
                  type="button"
                  style={{
                    background: "#2ca94f",
                    color: "#fff",
                    border: "none",
                    padding: "0 14px",
                    borderRadius: "0 8px 8px 0",
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <FaMapMarkerAlt />
                </button>
              </div>
            </div>

            {/* Budget */}
            <div style={{ marginBottom: 24 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Budget (Optional)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="₹ Enter Budget"
                style={{
                  width: "100%",
                  padding: 12,
                  borderRadius: 8,
                  border: "1px solid #ececec",
                }}
              />
            </div>

            {/* CTA */}
            <div>
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  background: "#f6b400",
                  border: "none",
                  borderRadius: 28,
                  fontWeight: 800,
                  color: "#111",
                  cursor: "pointer",
                  boxShadow: "0 8px 18px rgba(246,180,0,0.12)",
                }}
              >
                Get Recommendations
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
