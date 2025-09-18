// src/pages/Results.jsx
import React from "react";
import { Link } from "react-router-dom";

const crops = [
  {
    id: "corn",
    title: "Corn",
    desc: "High yield potential in your region.",
    img: "/images/corn.jpg",
  },
  {
    id: "soybeans",
    title: "Soybeans",
    desc: "Good market demand and suitable soil conditions.",
    img: "/images/soybeans.jpg",
  },
  {
    id: "wheat",
    title: "Wheat",
    desc: "Resistant to local pests and diseases.",
    img: "/images/wheat.jpg",
  },
];

export default function Results() {
  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR (same as your 5th page) */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-green-700 flex items-center justify-center">
                {/* small logo */}
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C12 2 12.5 5 15 6.5C17.5 8 21 8 21 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 2C12 2 11.5 5 9 6.5C6.5 8 3 8 3 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-lg font-semibold">AgroRhythm</span>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-gray-700">
              <Link to="/dashboard" className="hover:text-green-700">Dashboard</Link>
              <Link to="/results" className="font-semibold text-gray-900">Recommendations</Link>
              <Link to="/marketplace" className="hover:text-green-700">Marketplace</Link>
              <Link to="/community" className="hover:text-green-700">Community</Link>
            </nav>

            <div className="flex items-center gap-4">
              {/* profile icon - click-driven behaviour can be added separately */}
              <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                <img src="/profile-placeholder.png" alt="profile" className="object-cover w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold text-center mb-3">Best Crops for You <span className="ml-2">🌱</span></h1>
          <p className="text-center text-gray-600 mb-12">Based on your farm's data, we recommend the following crops for optimal growth.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {crops.map((c) => (
              <article key={c.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                <Link to={`/crop/${c.id}`} className="block hover:opacity-95">
                  <div className="h-48 w-full overflow-hidden">
                    <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                    <p className="text-gray-600">{c.desc}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
