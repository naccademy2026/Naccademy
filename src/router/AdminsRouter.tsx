// AdminRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Layout Components
import Header from "../components/layout/header/header_Navbar";
import InstructorSidebar from "../components/layout/default_Sidebar/InstructorSidebar";

// Admin Pages
import CreateCourse from "../pages/Admin/CreateCourse";

export default function AdminRouter() {
  const [activeSection, setActiveSection] = useState<string>("courses");

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <InstructorSidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
        />

        <main className="flex-1 overflow-auto" style={{ marginLeft: "280px" }}>
          <Routes>
            <Route path="/" element={<Navigate to="my-courses" replace />} />
            <Route path="my-courses" element={<CreateCourse />} />
            <Route path="*" element={<Navigate to="my-courses" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}