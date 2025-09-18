import React from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Navbar
 * props:
 *  - showLogout (bool) -> shows Logout button if true, otherwise shows Login
 */
export default function Navbar({ showLogout = false }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // remove stored user info (if you use localStorage)
    localStorage.removeItem("farmerName");
    navigate("/"); // go to language selection
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="relative container mx-auto px-6 py-4 flex items-center h-16">
        {/* Left: logo */}
        <div className="flex items-center">
          <img src="/images/logo.png" alt="logo" className="h-8 w-8 mr-3" />
          <span className="font-semibold text-lg text-gray-800">AgroRhythm</span>
        </div>

        {/* Centered navigation: absolutely centered so it stays visually centered */}
        <nav className="absolute left-1/2 transform -translate-x-1/2">
          <ul className="flex gap-8 items-center">
            <li>
              <Link to="/services" className="text-gray-700 hover:text-green-600">
                Services
              </Link>
            </li>
            <li>
              <Link to="/community" className="text-gray-700 hover:text-green-600">
                Community
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-700 hover:text-green-600">
                About Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right: Login / Logout */}
        <div className="ml-auto">
          {showLogout ? (
            <button
              onClick={handleLogout}
              className="bg-green-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-green-700"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-green-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-green-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
