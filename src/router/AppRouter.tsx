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
import ProfileCoursesViewAll from "../pages/Profile/profile_CoursesViewAll"; 
//AppRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";

  // Map routes to section IDs for sidebar active state
  const routeToSectionMap: Record<string, string> = {
    "/": "home",
    "/home": "home",
    "/explore": "explore",
    "/classrooms": "classrooms",
    "/attendance": "attendance",
    "/placements": "placements",
    "/profile": "profile",
    "/profile/courses": "profile",
  };

  useEffect(() => {
    setActiveSection(routeToSectionMap[location.pathname] || "home");
  }, [location.pathname]);
import StudentRouter from "./StudentsRouter";
import InstructorRouter from "./InstructorsRouter";
import AdminRouter from "./AdminsRouter";

export default function AppRouter() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header/Navigation */}
      <MergedHeader />

      {/* Sidebar (Fixed) */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content - with left margin for fixed sidebar */}
      <main className="flex-1 overflow-auto" style={{ marginLeft: "280px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/explore" element={<CourseDetails />} />
          <Route path="/classrooms" element={<ClassRoom />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/placements" element={<Placement />} />
          <Route path="/profile" element={<ProfileLanding />} />
          <Route path="/profile/courses" element={<ProfileCoursesViewAll />} /> {/* Add the new route here */}

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
    <Routes>
      {/* Instructor */}
      <Route path="/instructor/*" element={<InstructorRouter />} />

      {/* Admin */}
      <Route path="/admin/*" element={<AdminRouter />} />
      {/* Student */}
      <Route path="/*" element={<StudentRouter />} />
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}