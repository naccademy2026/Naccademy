import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Layout Components
import Header from "../components/layout/header/header_Navbar";
import InstructorSidebar from "../components/layout/default_Sidebar/InstructorSidebar";

// Pages
import InstructorHome from "../pages/Instructors/InstructorHome";
import InstructorAttendance from "../pages/Instructors/InstructorAttend/InstructorAttendance";
import InstructProfilePage from "../pages/Instructors/ProfilePage";
import MyFeedPage from "../pages/Instructors/MyFeed/Feed";
import MyFeedHomePage from "../pages/Instructors/MyFeed/MyFeedHome";

// Attendance Detail Page
import CourseAttendanceDetail from "../pages/Instructors/InstructorAttend/CourseAttendanceDetail";

// ⭐ YOUR NEW FEED SUB-PAGES
import AssignmentsPage from "../pages/Instructors/MyFeed/AssignmentsPage";
import MockInterviewPage from "../pages/Instructors/MyFeed/MockInterviewPage";
import MaterialsPage from "../pages/Instructors/MyFeed/MaterialsPage";
import FeedbacksPage from "../pages/Instructors/MyFeed/FeedbacksPage";

export default function InstructorRouter() {
  const [activeSection, setActiveSection] = useState("home");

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
            {/* HOME */}
            <Route path="home" element={<InstructorHome />} />

            {/* ATTENDANCE */}
            <Route path="attendance/:courseCode" element={<CourseAttendanceDetail />} />
            <Route path="attendance" element={<InstructorAttendance />} />

            {/* PROFILE */}
            <Route path="profile" element={<InstructProfilePage />} />

            {/* FEED MAIN */}
            <Route path="feed" element={<MyFeedPage />} />

            {/* FEED HOME (INSIDE FEED SECTION) */}
            <Route path="myfeedHome" element={<MyFeedHomePage />} />

            {/* ⭐ FEED SUB-PAGES */}
            <Route path="assignments" element={<AssignmentsPage />} />
            <Route path="mock-interview" element={<MockInterviewPage />} />
            <Route path="materials" element={<MaterialsPage />} />
            <Route path="feedbacks" element={<FeedbacksPage />} />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/instructor/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
