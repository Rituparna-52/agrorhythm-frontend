// src/pages/ServiceAiCrop.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const cropCards = [
  {
    id: "corn",
    title: "Corn",
    subtitle: "High yield potential in your region.",
    img: "https://images.unsplash.com/photo-1617191517693-7c1b5f6f7e7b?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "soybeans",
    title: "Soybeans",
    subtitle: "Good market demand and suitable soil conditions.",
    img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "wheat",
    title: "Wheat",
    subtitle: "Resistant to local pests and diseases.",
    img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop",
  },
];

const ServiceAiCrop = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    // Simple "coming soon" behavior
    // You may replace with a modal or toast component if you have one
    alert("Get Started — coming soon! We'll enable this feature shortly.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple header reused style */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <img src="/logo192.png" alt="AgroRhythm" className="h-8 w-8" />
            <span className="text-xl font-bold text-gray-800">AgroRhythm</span>
          </div>

          <nav className="hidden md:flex gap-8 mx-auto absolute left-0 right-0 justify-center pointer-events-none">
            <div className="pointer-events-auto flex gap-8 text-gray-700 font-medium">
              <a className="hover:text-green-600 transition" href="/home">Home</a>
              <a className="hover:text-green-600 transition" href="/services">Services</a>
              <a className="hover:text-green-600 transition" href="/community">Community</a>
              <a className="hover:text-green-600 transition" href="/about">About Us</a>
            </div>
          </nav>

          <div className="flex items-center gap-4">
            <button className="px-4 py-2 bg-green-600 text-white rounded-full shadow hover:bg-green-700 transition">
              Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-3">Best Crops for You</h1>
        <p className="text-center text-gray-500 mb-8">Based on your farm's data, we recommend the following crops for optimal growth.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cropCards.map((c) => (
            <div key={c.id} className="bg-white rounded-xl overflow-hidden shadow">
              <div className="h-44 md:h-48 w-full overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{c.title}</h3>
                <p className="text-gray-600">{c.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={handleGetStarted}
            className="inline-block px-8 py-3 bg-yellow-400 rounded-full font-semibold shadow hover:bg-yellow-500 transition"
          >
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
};

export default ServiceAiCrop;
