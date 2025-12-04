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
// import CourseDetails from "../pages/Instructors/MyCourses/CourseDetails";


export default function InstructorRouter() {
  const [activeSection, setActiveSection] = useState<string>("home");
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <InstructorSidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        <main className="flex-1 overflow-auto">

          <Routes>
            <Route path="home" element={<InstructorHome />} />
            <Route path="courses" element={<MyCourses onViewMore={function (course: any): void {
              throw new Error("Function not implemented.");
            } }/>} />
            {/* <Route path="courses/:courseId" element={<CourseDetails />} /> */}
            <Route path="attendance" element={<InstructorAttendance />} />
            <Route path="profile" element={<InstructProfilePage />} />
            <Route path="feed" element={<MyFeedPage />} />
            <Route path="*" element={<Navigate to="/instructor/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}