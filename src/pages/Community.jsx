// src/pages/Community.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo"; // ✅ Unified AgroRhythm logo

const CATEGORIES = [
  "Crop Management",
  "Pest & Disease Control",
  "Soil Health",
  "Irrigation",
  "Market Talk",
];

const SAMPLE_POSTS = [
  {
    id: "p-1",
    author: "John Doe",
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    category: "Crop Management",
    content:
      "Best practices for tomato cultivation in sandy soil? I'm having trouble getting a good yield this season. Any tips?",
    likes: 12,
    likedBy: [],
    comments: [
      {
        id: "c-1",
        author: "Jane Smith",
        createdAt: Date.now() - 1000 * 60 * 60,
        text:
          "Hey John! Sandy soil drains quickly, so frequent drip irrigation helps. Adding organic compost will improve retention.",
      },
    ],
  },
  {
    id: "p-2",
    author: "Maria Garcia",
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    category: "Market Talk",
    content: "Corn prices on the rise — good time to sell?",
    likes: 8,
    likedBy: [],
    comments: [],
  },
];

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function readUserName() {
  const keys = ["profileName", "agro_user_name", "userName"];
  for (const k of keys) {
    const v = localStorage.getItem(k);
    if (v && v.trim()) return v.trim();
  }
  return "Farmer";
}

export default function Community() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(() => {
    try {
      const raw = localStorage.getItem("agro_posts");
      if (raw) return JSON.parse(raw);
    } catch {}
    return SAMPLE_POSTS;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newContent, setNewContent] = useState("");
  const [creatingCategory, setCreatingCategory] = useState("Crop Management");
  const currentUser = useMemo(() => readUserName(), []);

  useEffect(() => {
    localStorage.setItem("agro_posts", JSON.stringify(posts));
  }, [posts]);

  function handleCreatePost() {
    if (!newContent.trim()) return;
    const p = {
      id: "p-" + Math.random().toString(36).slice(2, 9),
      author: currentUser,
      createdAt: Date.now(),
      category: creatingCategory,
      content: newContent.trim(),
      likes: 0,
      likedBy: [],
      comments: [],
    };
    setPosts((s) => [p, ...s]);
    setNewContent("");
  }

  function toggleLike(postId) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: p.likedBy.includes(currentUser) ? p.likes - 1 : p.likes + 1,
              likedBy: p.likedBy.includes(currentUser)
                ? p.likedBy.filter((u) => u !== currentUser)
                : [...p.likedBy, currentUser],
            }
          : p
      )
    );
  }

  function addComment(postId, text) {
    if (!text.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: "c-" + Math.random().toString(36).slice(2, 9), author: currentUser, createdAt: Date.now(), text },
              ],
            }
          : p
      )
    );
  }

  function handleLogout() {
    navigate("/");
  }

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ NAVBAR with unified AgroRhythm logo */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <Logo /> {/* ✅ unified logo */}

            <nav className="flex items-center gap-8 text-gray-700">
              <button onClick={() => navigate("/recommendations")} className="hover:text-green-700">
                Services
              </button>
              <button onClick={() => navigate("/community")} className="font-semibold text-gray-900">
                Community
              </button>
              <button onClick={() => navigate("/about")} className="hover:text-green-700">
                About Us
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
              >
                Logout
              </button>
              <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                {currentUser.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-extrabold text-center mb-3">Community Forum</h1>
        <p className="text-center text-gray-600 mb-8">
          Connect with fellow farmers, share your knowledge, and grow together.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar categories */}
          <aside className="md:col-span-3">
            <div className="bg-white border rounded-lg p-5 shadow-sm">
              <h4 className="font-semibold mb-3">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className={`w-full text-left px-3 py-2 rounded ${
                      selectedCategory === "All" ? "bg-green-50 text-green-800" : "hover:bg-gray-100"
                    }`}
                  >
                    All
                  </button>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCreatingCategory(cat);
                      }}
                      className={`w-full text-left px-3 py-2 rounded ${
                        selectedCategory === cat ? "bg-green-50 text-green-800" : "hover:bg-gray-100"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main feed */}
          <section className="md:col-span-9 space-y-6">
            {/* create post */}
            <div className="bg-white border rounded-lg p-4 shadow-sm">
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Start a new discussion..."
                className="w-full border rounded p-3 min-h-[80px] resize-none focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <div className="flex items-center justify-between mt-3">
                <select
                  value={creatingCategory}
                  onChange={(e) => setCreatingCategory(e.target.value)}
                  className="border rounded px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <button
                  onClick={handleCreatePost}
                  className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700"
                >
                  Create Post
                </button>
              </div>
            </div>

            {/* posts */}
            {filteredPosts.map((p) => (
              <article key={p.id} className="bg-white border rounded-lg shadow-sm p-5">
                <header className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                    {p.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div className="font-semibold">{p.author}</div>
                    <div className="text-xs text-gray-500">{timeAgo(p.createdAt)}</div>
                  </div>
                  <span className="ml-auto text-xs bg-green-50 text-green-700 px-2 py-1 rounded">{p.category}</span>
                </header>

                <p className="mt-3 text-gray-800">{p.content}</p>

                <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                  <button onClick={() => toggleLike(p.id)} className="hover:text-green-600">
                    👍 {p.likes}
                  </button>
                  <span>💬 {p.comments.length}</span>
                </div>

                {/* comments */}
                <div className="mt-3 space-y-2">
                  {p.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2">
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium">
                        {c.author[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{c.author}</div>
                        <div className="text-gray-700">{c.text}</div>
                      </div>
                    </div>
                  ))}

                  {/* add comment */}
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      className="flex-1 border rounded px-3 py-1 text-sm"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.currentTarget.value.trim()) {
                          addComment(p.id, e.currentTarget.value.trim());
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
