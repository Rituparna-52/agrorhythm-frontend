// src/pages/Profile.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Profile (Create Farmer Profile) - third page
 * Exactly styled; Continue navigates to /recommendations
 */
export default function Profile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    location: "",
    email: "",
  });

  function handleChange(e) {
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function handleContinue(e) {
    e.preventDefault();
    // simple validation
    if (!formData.name || !formData.age || !formData.phone || !formData.location || !formData.email) {
      alert("Please fill all fields");
      return;
    }
    // navigate to recommendations (4th page)
    navigate("/recommendations", { state: { profile: formData } });
  }

  function handleGoogleSignIn() {
    // Simulated frontend sign-in (pre-fill)
    const sample = {
      name: "Asha Devi",
      age: "36",
      phone: "+91 98765 43210",
      location: "Koraput, Odisha",
      email: "asha.devi@example.com",
    };
    setFormData(sample);
    alert("Simulated Google sign-in: form pre-filled");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex flex-col items-center mb-4">
          <div className="h-16 w-16 rounded-full bg-green-600 flex items-center justify-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M12 4v6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 20c0-4 4-6 6-6s6 2 6 6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 9c2-1 3-3 7-3s6 2 7 3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900">Create Your Farmer Profile</h2>
          <p className="text-gray-500 mt-1 mb-4 text-center">
            Welcome to <span className="text-green-600 font-medium">AgroRhythm</span>. Get started below.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border rounded-md" placeholder="John Doe" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Age</label>
              <input name="age" type="number" value={formData.age} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border rounded-md" placeholder="35" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border rounded-md" placeholder="+91 98765 43210" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <input name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border rounded-md" placeholder="e.g., Central Valley, California" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border rounded-md" placeholder="you@example.com" required />
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md font-semibold">Continue</button>

          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="text-gray-400 text-sm">Or</div>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <button type="button" onClick={handleGoogleSignIn} className="w-full border rounded-md py-2 flex items-center justify-center gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="G" className="h-5 w-5" />
            <span>Sign in with Google</span>
          </button>
        </form>
      </div>
    </div>
  );
}
