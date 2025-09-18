// src/pages/ServicePlaceholder.jsx
import React from "react";
import Navbar from "../components/Navbar";

export default function ServicePlaceholder({ title, description }) {
  return (
    <div>
      <Navbar showHome={true} />
      <main className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl shadow p-8 max-w-2xl text-center">
          <h1 className="text-2xl font-bold mb-4">{title}</h1>
          <p className="text-gray-600 mb-6">{description}</p>
          <p className="text-sm text-gray-400">This page is a frontend placeholder — implement real UI here later.</p>
        </div>
      </main>
    </div>
  );
}
