// src/pages/Services.jsx
import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const handleServiceClick = (service) => {
    if (service === "AI Crop Recommendations") {
      navigate("/recommendations");
    } else {
      navigate("/coming-soon");
    }
  };

  const services = [
    {
      title: "AI Crop Recommendations",
      desc: "Get personalized crop suggestions based on your soil type, climate, and location.",
      icon: "🌱",
    },
    {
      title: "Real-time Weather Forecasting",
      desc: "Access accurate and hyperlocal weather forecasts to plan your farming activities effectively.",
      icon: "☀️",
    },
    {
      title: "Pest & Disease Detection",
      desc: "Upload images of your crops to get instant diagnoses of pests and diseases.",
      icon: "🐛",
    },
    {
      title: "Fertilizer Calculator",
      desc: "Determine the optimal amount of fertilizer for your crops and reduce waste.",
      icon: "🧪",
    },
    {
      title: "Market Price Information",
      desc: "Stay updated with the latest market prices for crops in your region.",
      icon: "📈",
    },
    {
      title: "Farmer Community Forum",
      desc: "Connect with fellow farmers, share knowledge, and discuss best practices.",
      icon: "👨‍🌾",
    },
  ];

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar showLogout={true} />

      <div className="text-center mt-10">
        <h1 className="text-3xl font-extrabold">Our Services</h1>
        <p className="text-gray-500 mt-2">
          Empowering farmers with data-driven insights for a prosperous harvest.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10 px-6">
        {services.map((s, i) => (
          <div
            key={i}
            onClick={() => handleServiceClick(s.title)}
            className="bg-white shadow-md hover:shadow-xl rounded-2xl p-6 cursor-pointer transition transform hover:scale-105"
          >
            <div className="text-4xl">{s.icon}</div>
            <h3 className="mt-4 font-bold text-lg">{s.title}</h3>
            <p className="text-gray-500 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-16 mb-10">
        <h2 className="text-xl font-extrabold">
          Ready to boost your farm's productivity?
        </h2>
        <p className="text-gray-500 mt-2">
          Join AgroRhythm today and take the first step towards smarter farming.
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-8 mt-4 rounded-full shadow-lg">
          Get Started Now
        </button>
      </div>
    </div>
  );
};

export default Services;
