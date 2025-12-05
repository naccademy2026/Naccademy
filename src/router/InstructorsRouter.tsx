//InstructorsRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Instructor Layout Components
import Header from "../components/layout/header/header_Navbar";
import InstructorSidebar from "../components/layout/default_Sidebar/InstructorSidebar";

// Instructor Pages
import InstructorHome from "../pages/Instructors/InstructorHome";
import MyCourses  from "../pages/Instructors/MyCourses/MyCourses";
import InstructorAttendance from "../pages/Instructors/InstructorAttend/InstructorAttendance";
import InstructProfilePage from "../pages/Instructors/ProfilePage";
import MyFeedPage from "../pages/Instructors/MyFeed/Feed";
// If the real CourseAttendanceDetail module doesn't exist yet, provide a local placeholder
// Replace this with the real import once the file is created at:
// ../pages/Instructors/InstructorAttend/CourseAttendanceDetail
const CourseAttendanceDetail = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Course Attendance Detail</h1>
      <p className="mt-2 text-gray-600">This is a placeholder component — create the real CourseAttendanceDetail page to replace this.</p>
    </div>
  );
};
export default function InstructorRouter() {
  const [activeSection, setActiveSection] = useState<string>("home");
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <InstructorSidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        <main className="flex-1 overflow-auto" style={{ marginLeft: "280px" }}>
          <Routes>
            <Route path="home" element={<InstructorHome />} />
            <Route path="courses" element={<MyCourses onViewMore={function (course: any): void {
              throw new Error("Function not implemented.");
            } }/>} />
            <Route path="attendance" element={<InstructorAttendance />} />
            <Route path="profile" element={<InstructProfilePage />} />
            <Route path="feed" element={<MyFeedPage />} />
            <Route path ="attendance/:courseCode" element={<CourseAttendanceDetail />} />
            <Route path="*" element={<Navigate to="/instructor/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}