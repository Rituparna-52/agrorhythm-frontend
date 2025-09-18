// src/pages/Marketplace.jsx
import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";

/**
 * Marketplace page
 * Expects product images to be placed in public/images/ (see filenames in instructions)
 */

const ALL_PRODUCTS = [
  {
    id: "tomatoes",
    title: "Fresh Organic Tomatoes",
    desc: "Plump, juicy, and bursting with flavor. Grown using sustainable farming practices.",
    price: 2.99,
    unit: "lb",
    image: "/images/tomatoes.jpg",
    category: "Produce",
  },
  {
    id: "golden_corn",
    title: "Golden Sweet Corn",
    desc: "Harvested at peak sweetness. Perfect for grilling, boiling, or roasting.",
    price: 0.75,
    unit: "ear",
    image: "/images/golden_corn.jpg",
    category: "Produce",
  },
  {
    id: "eggs",
    title: "Free-Range Eggs",
    desc: "Fresh eggs from happy, pasture-raised hens. Rich yolks and firm whites.",
    price: 5.0,
    unit: "dozen",
    image: "/images/eggs.jpg",
    category: "Dairy",
  },
  {
    id: "honey",
    title: "Artisanal Honey",
    desc: "Raw and unfiltered wildflower honey, straight from the hive.",
    price: 12.0,
    unit: "jar",
    image: "/images/honey.jpg",
    category: "Pantry",
  },
  {
    id: "potatoes",
    title: "Russet Potatoes",
    desc: "Versatile and earthy potatoes, perfect for baking, mashing, or frying.",
    price: 1.5,
    unit: "lb",
    image: "/images/potatoes.jpg",
    category: "Produce",
  },
  {
    id: "apples",
    title: "Crisp Gala Apples",
    desc: "Sweet and crunchy apples, hand-picked from our family orchard.",
    price: 2.0,
    unit: "lb",
    image: "/images/apples.jpg",
    category: "Produce",
  },
];

const categories = ["All", "Produce", "Dairy", "Pantry"];

export default function Marketplace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20); // slider max
  const [messageTarget, setMessageTarget] = useState(null); // product to message
  const [showMessageBox, setShowMessageBox] = useState(false);

  // compute filtered products
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (p.price > maxPrice) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, maxPrice]);

  const handleMessage = (product) => {
    setMessageTarget(product);
    setShowMessageBox(true);
  };

  const sendMessage = () => {
    const name = document.getElementById("msg-name")?.value || "Farmer";
    const msg = document.getElementById("msg-text")?.value || "";
    alert(`Message sent to seller of "${messageTarget.title}"\n\nFrom: ${name}\nMessage: ${msg}`);
    setShowMessageBox(false);
    setMessageTarget(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      <Navbar showLogout={true} />

      <div style={{ padding: "28px", maxWidth: 1150, margin: "0 auto" }}>
        <h2 style={{ fontSize: 28, marginBottom: 6 }}>Marketplace</h2>

        <div style={{ display: "flex", gap: 20, marginTop: 18 }}>
          {/* Filters column */}
          <aside style={{ width: 260 }}>
            <div style={{ background: "#fff", padding: 18, borderRadius: 12, boxShadow: "0 6px 18px rgba(12,24,16,0.04)" }}>
              <h4 style={{ marginTop: 0 }}>Filters</h4>

              <div style={{ position: "relative", marginBottom: 12 }}>
                <FaSearch style={{ position: "absolute", left: 12, top: 12, color: "#9aa0a6" }} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  style={{
                    width: "100%",
                    padding: "10px 12px 10px 36px",
                    borderRadius: 8,
                    border: "1px solid #e6e6e6",
                    outline: "none",
                    fontSize: 14,
                  }}
                />
              </div>

              <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e6e6e6", marginBottom: 14 }}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>

              <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>Price Range</label>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 12 }}>$0</span>
                <input type="range" min="0" max="50" step="0.5" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ flex: 1 }} />
                <span style={{ fontSize: 12 }}>${maxPrice.toFixed(2)}</span>
              </div>

              <div style={{ height: 8 }} />
              <input value={""} disabled style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #f0f0f0", color: "#999", fontSize: 12 }} placeholder="$0 - $1000+" />
            </div>
          </aside>

          {/* Products grid */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {filtered.map((p) => (
                <div key={p.id} style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 26px rgba(12,24,16,0.06)" }}>
                  <div style={{ height: 150, background: "#f4f4f4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {/* Image from public/images */}
                    <img src={p.image} alt={p.title} style={{ width: "100%", height: "150px", objectFit: "cover" }} onError={(e) => { e.target.src = "/images/placeholder.png"; }} />
                  </div>

                  <div style={{ padding: 18 }}>
                    <h3 style={{ margin: 0, fontSize: 18 }}>{p.title}</h3>
                    <p style={{ color: "#6b7280", fontSize: 13, marginTop: 10 }}>{p.desc}</p>

                    <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ fontSize: 16 }}>${p.price.toFixed(2)} <span style={{ color: "#7c7c7c", fontWeight: 500, fontSize: 12 }}>/ {p.unit}</span></strong>
                      <button onClick={() => handleMessage(p)} style={{ border: "1px solid #e6e6e6", background: "#fff", padding: "8px 12px", borderRadius: 8, cursor: "pointer" }}>Message Seller</button>
                    </div>
                  </div>
                </div>
              ))}

              {filtered.length === 0 && (
                <div style={{ gridColumn: "1/-1", padding: 30, textAlign: "center", color: "#6b7280" }}>
                  No products found. Try changing filters.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message modal (simple) */}
      {showMessageBox && messageTarget && (
        <div style={{
          position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,0.35)", zIndex: 2000
        }}>
          <div style={{ width: 520, background: "#fff", borderRadius: 12, padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>Message seller — {messageTarget.title}</h3>
            <input id="msg-name" placeholder="Your name" style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #e6e6e6", marginBottom: 8 }} />
            <textarea id="msg-text" placeholder="Write a short message..." style={{ width: "100%", minHeight: 120, padding: 10, borderRadius: 8, border: "1px solid #e6e6e6" }} />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 10 }}>
              <button onClick={() => { setShowMessageBox(false); setMessageTarget(null); }} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>Cancel</button>
              <button onClick={sendMessage} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: "#2ca94f", color: "#fff" }}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
