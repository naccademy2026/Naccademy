// AdminRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Layout Components
import Header from "../components/layout/header/header_Navbar";
import InstructorSidebar from "../components/layout/default_Sidebar/InstructorSidebar";
import { SidebarProvider, useSidebar } from "../components/layout/SidebarProvider";


// Admin Pages
import CreateCourse from "../pages/Admin/CreateCourse";

export default function AdminRouter() {
  const [activeSection, setActiveSection] = useState<string>("courses");

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <Header />

        {/* use a small consumer to read sidebar state */}
        <ContentWithSidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </div>
    </SidebarProvider>
  );
}

function ContentWithSidebar({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) {
  const { isOpen, isDesktop } = useSidebar();

  return (
    <div className="flex flex-1 overflow-hidden">
      <InstructorSidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      <main
        className="flex-1 overflow-auto"
        style={{ marginLeft: isDesktop && isOpen ? "280px" : 0 }}
      >
        <Routes>
          <Route path="/" element={<Navigate to="my-courses" replace />} />
          <Route path="my-courses" element={<CreateCourse />} />
          <Route path="*" element={<Navigate to="my-courses" replace />} />
        </Routes>
      </main>
    </div>
  );
}