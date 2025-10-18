import React, { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { AboutSection } from "./components/AboutSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";
import Test from "./pages/Test";
import LoginModal from "./components/LoginModal/LoginModal";

const AdminApp = lazy(() => import("./admin/AdminApp"));

function Home() {
  return (
    <main className="pt-0">
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <AboutSection />
      <TestimonialsSection />
    </main>
  );
}

export default function App() {
  // Global login modal control
  const [showLogin, setShowLogin] = useState(false);

  // Optional: close modal with Escape key for better UX/accessibility
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showLogin) setShowLogin(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showLogin]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header can open the modal via prop */}
      <Header openLogin={() => setShowLogin(true)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tests" element={<Test />} />

        {/* Small helpful route to open modal directly by navigating to /login */}
        <Route
          path="/login"
          element={
            <div className="p-8">
              <h2 className="text-xl font-semibold mb-2">Login</h2>
              <p className="mb-4">This page opens the login modal for a smoother flow.</p>
              <button
                className="px-4 py-2 rounded bg-[var(--medical-green)] text-white"
                onClick={() => setShowLogin(true)}
              >
                Open Login
              </button>
            </div>
          }
        />

        {/* Admin (lazy loaded). Make sure AdminApp exists at ./admin/AdminApp */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="p-8">Loading admin panel…</div>}>
              <AdminApp />
            </Suspense>
          }
        />
      </Routes>

      <Footer />

      {/* Global Login Modal */}
      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={(payload) => {
          // handle login payload here (or forward to auth)
          console.log("User login:", payload);
          setShowLogin(false);
        }}
      />
    </div>
  );
}
