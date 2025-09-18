// src/pages/LanguageSelect.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LanguageSelect = () => {
  const navigate = useNavigate();

  const handleSelect = (lang) => {
    navigate("/login", { state: { lang } });
  };

  return (
    <div
      className="flex flex-col min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1887&auto=format&fit=crop')",
      }}
    >
      {/* Slim Header with logo on the left */}
      <header className="bg-white shadow-md px-4 py-2 flex justify-start">
        <div className="flex items-center space-x-2">
          {/* Green icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"
            />
          </svg>
          <h1 className="text-xl font-bold text-gray-900">AgroRhythm</h1>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow flex items-center justify-center">
        <div className="bg-white bg-opacity-85 backdrop-blur-sm p-10 rounded-2xl shadow-2xl text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Welcome to AgroRhythm
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Please select your preferred language to continue.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <button
              className="px-8 py-3 rounded-full font-semibold text-lg bg-yellow-400 text-gray-900 shadow-lg hover:bg-yellow-500 transition"
              onClick={() => handleSelect("en")}
            >
              English
            </button>

            <button
              className="px-8 py-3 rounded-full font-semibold text-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition"
              onClick={() => handleSelect("hi")}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LanguageSelect;
