import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MergedHeader from "../components/layout/header/header_Navbar";
import Sidebar from "../components/layout/default_Sidebar/sidebar";
import Home from "../pages/Home/home_Landing";

const AppRouter: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("home");
  const location = useLocation();

  // Map routes to section IDs for sidebar active state
  const routeToSectionMap: Record<string, string> = {
    "/": "home",
    "/home": "home",
    "/explore": "explore",
    "/classrooms": "classrooms",
    "/attendance": "attendance",
    "/placements": "placements",
    "/profile": "profile",
  };

  useEffect(() => {
    setActiveSection(routeToSectionMap[location.pathname] || "home");
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header/Navigation */}
      <MergedHeader />

      {/* Content Area with Sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />

            <Route
              path="/explore"
              element={
                <div className="p-8">
                  <h2 className="text-2xl font-bold">Explore Courses</h2>
                  <p className="mt-4 text-gray-600">Browse and enroll in courses here.</p>
                </div>
              }
            />

            <Route
              path="/classrooms"
              element={
                <div className="p-8">
                  <h2 className="text-2xl font-bold">My Classrooms</h2>
                  <p className="mt-4 text-gray-600">Your enrolled classrooms will appear here.</p>
                </div>
              }
            />

            <Route
              path="/attendance"
              element={
                <div className="p-8">
                  <h2 className="text-2xl font-bold">Attendance</h2>
                  <p className="mt-4 text-gray-600">Track your attendance records here.</p>
                </div>
              }
            />

            <Route
              path="/placements"
              element={
                <div className="p-8">
                  <h2 className="text-2xl font-bold">Placements</h2>
                  <p className="mt-4 text-gray-600">View placement opportunities and updates.</p>
                </div>
              }
            />

            <Route
              path="/profile"
              element={
                <div className="p-8">
                  <h2 className="text-2xl font-bold">Profile</h2>
                  <p className="mt-4 text-gray-600">Manage your profile settings here.</p>
                </div>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AppRouter;
