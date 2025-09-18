// src/pages/CropDetail.jsx
// src/pages/CropDetail.jsx
import React, { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

/**
 * CropDetail page (6th page)
 * - Route: /crop/:id
 * - Expects images to be available in public/images/
 *    /images/corn.jpg, /images/soybeans.jpg, /images/wheat.jpg
 *
 * Download PDF button uses window.print() — users can select "Save as PDF".
 */

const CROP_DB = {
  corn: {
    name: "Corn",
    subtitle: "High yield potential in your region.",
    duration: "110 - 130 days",
    profit: "~25%",
    bullets: [
      "Prefers well-drained loamy soil.",
      "Requires warm temperatures and plenty of sunlight.",
      "Moderate water needs; irrigation can improve yield.",
    ],
    image: "/images/corn.jpg",
  },
  soybeans: {
    name: "Soybeans",
    subtitle: "Good market demand and suitable soil conditions.",
    duration: "90 - 110 days",
    profit: "~18%",
    bullets: [
      "Tolerates a range of soils; prefers loamy soils.",
      "Needs warm temperatures and regular rainfall.",
      "Rotational crop that fixes nitrogen into soil.",
    ],
    image: "/images/soybeans.jpg",
  },
  wheat: {
    name: "Wheat",
    subtitle: "Resistant to local pests and diseases.",
    duration: "120 - 150 days",
    profit: "~20%",
    bullets: [
      "Grows well in temperate climates with moderate rainfall.",
      "Prefers well-drained soils; tolerates a range of pH.",
      "Good crop for mechanized harvesting.",
    ],
    image: "/images/wheat.jpg",
  },
};

export default function CropDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const crop = useMemo(() => CROP_DB[id] || CROP_DB["corn"], [id]);

  const onDownloadPDF = () => {
    // Simple and reliable: open Print dialog — user can choose 'Save as PDF'
    // This avoids extra libraries and works across browsers.
    window.print();
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f7fff9", fontFamily: "'Inter', system-ui, Arial, sans-serif" }}>
      {/* Minimal navbar (no Settings) */}
      <header style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "12px 22px", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 18, background: "#2ca94f",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700
            }}>
              ↥
            </div>
            <Link to="/recommendations" style={{ textDecoration: "none", color: "#111", fontWeight: 700, fontSize: 20 }}>
              AgroRhythm
            </Link>
          </div>

          <nav style={{ display: "flex", gap: 28, alignItems: "center", color: "#333", fontSize: 15 }}>
            <Link to="/dashboard" style={{ color: "#444", textDecoration: "none" }}>Dashboard</Link>
            <Link to="/results" style={{ color: "#444", textDecoration: "none", fontWeight: 600 }}>Recommendations</Link>
            <Link to="/marketplace" style={{ color: "#444", textDecoration: "none" }}>Marketplace</Link>
            <Link to="/community" style={{ color: "#444", textDecoration: "none" }}>Community</Link>
            {/* SETTINGS intentionally removed on this page */}
            <div style={{ width: 40 }} />
            {/* Profile small bubble */}
            <div style={{ marginLeft: 8 }}>
              <button onClick={() => navigate("/profile")} style={{ width: 36, height: 36, borderRadius: 18, border: "none", background: "#eee", cursor: "pointer" }}>
                {/* show first letter if no image */}
                F
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main style={{ maxWidth: 1200, margin: "28px auto", padding: "0 18px" }}>
        <section style={{ padding: "10px 0 26px" }}>
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.05 }}>{`Crop Recommendation`}</h1>
          <p style={{ color: "#58606a", marginTop: 12, fontSize: 16 }}>{`Detailed information and AI-powered insights for ${crop.name}.`}</p>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 30, alignItems: "start" }}>
          {/* Left: details */}
          <div style={{ background: "#fff", borderRadius: 12, padding: 28, boxShadow: "0 12px 30px rgba(10,20,10,0.04)" }}>
            <h2 style={{ marginTop: 0, fontSize: 30 }}>{crop.name}</h2>
            <p style={{ color: "#55606b", marginTop: 8 }}>{crop.subtitle}</p>

            <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
              <div style={{ flex: 1, background: "#fafafa", borderRadius: 8, padding: 14 }}>
                <div style={{ fontSize: 12, color: "#7a7a7a" }}>Duration</div>
                <div style={{ marginTop: 8, fontWeight: 700 }}>{crop.duration}</div>
              </div>

              <div style={{ flex: 1, background: "#fafafa", borderRadius: 8, padding: 14 }}>
                <div style={{ fontSize: 12, color: "#7a7a7a" }}>Profit Margin</div>
                <div style={{ marginTop: 8, fontWeight: 700 }}>{crop.profit}</div>
              </div>
            </div>

            <h3 style={{ marginTop: 26 }}>Climate Needs</h3>
            <ul style={{ color: "#495057", lineHeight: 1.8 }}>
              {crop.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>

            <div style={{ marginTop: 22, display: "flex", gap: 10 }}>
              <button
                onClick={() => {
                  // if you want to route back to results
                  navigate("/results");
                }}
                style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}
              >
                Back to Recommendations
              </button>
            </div>
          </div>

          {/* Right: image + actions */}
          <aside style={{ position: "relative" }}>
            <div style={{ background: "#fff", borderRadius: 12, padding: 12, boxShadow: "0 8px 20px rgba(10,20,10,0.04)" }}>
              <img
                src={crop.image}
                alt={crop.name}
                style={{ width: "100%", height: 240, objectFit: "cover", borderRadius: 10 }}
                onError={(e) => (e.target.src = "/images/placeholder.png")}
              />
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              <button
                onClick={onDownloadPDF}
                style={{
                  background: "#2ca94f",
                  color: "#fff",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: 8,
                  cursor: "pointer",
                  boxShadow: "0 6px 14px rgba(44,169,79,0.18)",
                }}
              >
                Download PDF
              </button>

              <button
                onClick={() => window.print()}
                style={{
                  background: "#fff",
                  color: "#222",
                  border: "1px solid #e6e6e6",
                  padding: "10px 16px",
                  borderRadius: 8,
                  cursor: "pointer",
                }}
              >
                Print
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Simple footer spacing */}
      <div style={{ height: 120 }} />
    </div>
  );
}
