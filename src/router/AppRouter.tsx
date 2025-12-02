import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MergedHeader from "../components/layout/header/header_Navbar";
import Sidebar from "../components/layout/default_Sidebar/sidebar";
import Home from "../pages/Home/home_Landing";
import CourseDetails from "../pages/ExploreCourses/CourseDetails";
import ClassRoom from "../pages/MyClassroom/Class_Room";
import Attendance from "../pages/Attendance/Attendance";
import Placement from "../pages/Placements/Placement";
import ProfileLanding from "../pages/Profile/profile_Landing";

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
            <Route path="/explore" element={<CourseDetails />} />
            <Route path="/classrooms" element={<ClassRoom />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/placements" element={<Placement />} />
            <Route path="/profile" element={<ProfileLanding />} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AppRouter;
