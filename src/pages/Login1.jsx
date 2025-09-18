// src/pages/Login1.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login1() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8">
        {/* Circular green logo */}
        <div className="flex justify-center mb-6">
          <div
            className="h-20 w-20 rounded-full bg-green-500 flex items-center justify-center shadow-md"
            aria-hidden="true"
          >
            {/* plant icon inside circle (keeps it inline — no external asset required) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2C12 2 12.5 5 15 6.5C17.5 8 21 8 21 8" />
              <path d="M12 2C12 2 11.5 5 9 6.5C6.5 8 3 8 3 8" />
              <path d="M7 14C7 11 9.5 10 12 10C14.5 10 17 11 17 14" />
              <path d="M12 22V14" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-center text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
          AgroRhythm
        </h1>

        {/* Subtitle */}
        <p className="text-center text-sm sm:text-base text-gray-500 mb-8">
          AI-Powered Crop Recommendations
        </p>

        {/* Login Button */}
        <button
          onClick={() => navigate("/profile")}
          className="w-full inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-green-200 transition"
        >
          {/* entry/arrow icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 17l5-5-5-5" />
            <path d="M4 12h11" />
          </svg>

          <span className="text-lg">Login as Farmer</span>
        </button>
      </div>
    </div>
  );
}
