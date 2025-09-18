// src/components/Logo.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Logo({ clickable = true }) {
  const navigate = useNavigate();
  return (
    <div
      className={`flex items-center gap-2 ${clickable ? "cursor-pointer" : ""}`}
      onClick={() => clickable && navigate("/")}
    >
      <img
        src="/images/logo.png"   // ✅ place your AgroRhythm logo in public/images/logo.png
        alt="AgroRhythm logo"
        className="h-10 w-10 object-contain"
      />
      <span className="text-xl font-bold text-gray-800">AgroRhythm</span>
    </div>
  );
}
