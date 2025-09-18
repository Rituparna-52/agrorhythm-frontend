// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

/* Pages */
import LanguageSelect from "./pages/LanguageSelect";
import Login1 from "./pages/Login1";
import Profile from "./pages/Profile";
import Services from "./pages/Services";
import Community from "./pages/Community";
import Marketplace from "./pages/Marketplace";
import Recommendations from "./pages/Recommendations"; // <- updated to match file
import Results from "./pages/Results";
import CropDetail from "./pages/CropDetail";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import ComingSoon from "./pages/ComingSoon";

/** PageWrapper - common enter/exit animation (upward slide) */
const PageWrapper = ({ children }) => {
  const variants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
    exit: { opacity: 0, y: -40, transition: { duration: 0.35, ease: "easeIn" } },
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ width: "100%", minHeight: "100vh" }}
    >
      {children}
    </motion.div>
  );
};

/** AnimatedRoutes - uses location to animate route changes */
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LanguageSelect /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login1 /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
        <Route path="/recommendations" element={<PageWrapper><Recommendations /></PageWrapper>} />
        <Route path="/results" element={<PageWrapper><Results /></PageWrapper>} />
        <Route path="/crop/:id" element={<PageWrapper><CropDetail /></PageWrapper>} />

        <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
        <Route path="/community" element={<PageWrapper><Community /></PageWrapper>} />
        <Route path="/marketplace" element={<PageWrapper><Marketplace /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/coming-soon" element={<PageWrapper><ComingSoon /></PageWrapper>} />

        {/* fallback */}
        <Route path="*" element={<PageWrapper><LanguageSelect /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}
