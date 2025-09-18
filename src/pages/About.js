// src/pages/About.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";

const FARMER_IMG = "/images/farmer.png"; // put your farmer illustration in public/images/farmer.png

function getInitials() {
  const nm = localStorage.getItem("profileName") || localStorage.getItem("agro_user_name") || "";
  if (!nm) return "FA";
  return nm
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function About() {
  const navigate = useNavigate();

  function handleServices() {
    navigate("/recommendations");
  }
  function handleCommunity() {
    navigate("/community");
  }
  function handleLogout() {
    navigate("/"); // back to language page
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR with unified logo */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* ✅ AgroRhythm Logo */}
            <Logo />

            {/* center nav (Home removed) */}
            <nav className="hidden md:flex items-center gap-8 text-gray-700">
              <button onClick={handleServices} className="text-base hover:text-green-700">Services</button>
              <button onClick={handleCommunity} className="text-base hover:text-green-700">Community</button>
              <button className="text-base font-semibold text-gray-900">About Us</button>
            </nav>

            {/* right: logout + profile */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
              >
                Logout
              </button>
              <div
                title={localStorage.getItem("profileName") || "Farmer"}
                className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium"
              >
                {getInitials()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(6,10,8,0.48), rgba(6,10,8,0.28)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600&auto=format&fit=crop')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center drop-shadow-lg">About AgroRhythm</h1>
          <p className="mt-3 text-center text-white/90 max-w-2xl mx-auto">
            Empowering farmers with data-driven insights for a sustainable future.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 -mt-12 pb-20">
        <div className="bg-white rounded-xl shadow-xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* mission & vision */}
            <div className="md:col-span-7">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                To revolutionize agriculture by providing accessible, AI-powered tools that help farmers make informed decisions,
                increase crop yields, and promote sustainable farming practices worldwide.
              </p>

              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                We envision a world where every farmer, regardless of scale or location, has the knowledge and resources to cultivate
                healthier crops, build resilient farms, and contribute to a secure global food system.
              </p>
            </div>

            {/* farmer illustration */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
                <img src={FARMER_IMG} alt="Farmer illustration" className="w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* values */}
        <section className="mt-14">
          <h3 className="text-center text-2xl font-bold mb-6">Our Values</h3>
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold mb-2">Integrity</h4>
              <p className="text-sm text-gray-600">We are committed to transparency and honesty in all our interactions.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold mb-2">Innovation</h4>
              <p className="text-sm text-gray-600">We continuously seek to improve and innovate for the benefit of farmers.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold mb-2">Collaboration</h4>
              <p className="text-sm text-gray-600">We believe in the power of working together with farmers and partners.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
