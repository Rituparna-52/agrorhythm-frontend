// src/pages/RecommendForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function RecommendForm() {
  const navigate = useNavigate();
  const [soil, setSoil] = useState("Alluvial");
  const [season, setSeason] = useState("Kharif");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  function handleGetRecommendations(e) {
    e.preventDefault();
    // store input and go to results page
    localStorage.setItem("last_recommend_input", JSON.stringify({ soil, season, location, budget }));
    navigate("/results");
  }

  return (
    <div className="min-h-screen bg-green-50">
      {/* pass hideAuth so Navbar doesn't render Login/Logout controls here */}
      <Navbar showHome={true} hideAuth />

      <main className="py-12">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-white rounded-xl p-10 shadow-lg">
            <h1 className="text-3xl font-extrabold mb-3 text-center">Get AI-Powered Crop Recommendations</h1>
            <p className="text-center text-gray-600 mb-8">Fill in the details below to find the best crops for your farm.</p>

            <form onSubmit={handleGetRecommendations} className="space-y-6">
              <div>
                <label className="block font-medium mb-2">Soil Type</label>
                <div className="flex gap-4">
                  {["Alluvial", "Sandy", "Clay", "Loam"].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSoil(s)}
                      className={`px-6 py-3 rounded-lg border ${soil === s ? "bg-green-50 border-green-400" : "bg-white border-gray-200"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-medium mb-2">Crop Season</label>
                <div className="flex gap-4">
                  {["Kharif", "Rabi", "Zaid"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`px-4 py-2 rounded-full ${season === s ? "bg-green-600 text-white" : "bg-white border"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-medium mb-2">Location</label>
                <input className="w-full border rounded px-4 py-3" placeholder="Enter your State & District" value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>

              <div>
                <label className="block font-medium mb-2">Budget (Optional)</label>
                <input className="w-full border rounded px-4 py-3" placeholder="₹ Enter Budget" value={budget} onChange={(e) => setBudget(e.target.value)} />
              </div>

              <div>
                <button className="w-full bg-yellow-400 text-black py-3 rounded-full font-bold">Get Recommendations</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
