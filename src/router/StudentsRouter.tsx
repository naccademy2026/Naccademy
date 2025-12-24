import  { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MergedHeader from "../components/layout/header/header_Navbar";
import Sidebar from "../components/layout/default_Sidebar/sidebar";
import { SidebarProvider, useSidebar } from "../components/layout/SidebarProvider";
import Home from "../pages/Home/home_Landing";
import Enroled_Explore from "../pages/ExploreCourses/Enroled_Explore";
import MyClassrooms from "../pages/MyClassroom/Class_Room";
import JoinedClassrooms from "../pages/MyClassroom/Joinedclassrooms";
import ClassFeed from "../pages/MyClassroom/ClassFeed";
import Class_project from "../pages/MyClassroom/Class_project";
import Exam_Details from "../pages/MyClassroom/Exam_Details";
import Class_Notes from "../pages/MyClassroom/Class_Notes";
import MockInterviewDetails from "../pages/MyClassroom/Mock_Interview";
import ClassroomPeople from "../pages/MyClassroom/ClassroomPeople";
import CourseDetails from "../pages/ExploreCourses/CourseDetails";
import Placement from "../pages/Placements/Placement";
import ProfileLanding from "../pages/Profile/profile_Landing";
import ProfileCoursesViewAll from "../pages/Profile/profile_CoursesViewAll";
import Attendance from "../pages/Attendance/Attendance";
import AttendanceRolled from "../pages/Attendance/AttendanceRolled";
import AttendanceCourseDetails from "../pages/Attendance/AttendanceCourseDetails";
export default function StudentsRouter() {
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveSection(path || "home");
  }, [location.pathname]);

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-white flex flex-col">
        <MergedHeader />
        <ContentWithSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      </div>
    </SidebarProvider>
  );
}

function ContentWithSidebar({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) {
  const { isOpen, isDesktop } = useSidebar();

  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-auto" style={{ marginLeft: isDesktop && isOpen ? "280px" : 0 }}>
        <Routes>
          {/* Home Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          
          {/* Explore Routes */}
          <Route path="/explore" element={<Enroled_Explore />} />
          <Route path="/explore/:courseId" element={<CourseDetails />} />
          
          {/* Classroom Routes - Properly nested with URL parameters */}
          <Route path="/classrooms" element={<MyClassrooms />} />
          <Route path="/classrooms/my-classes" element={<JoinedClassrooms />} />
          <Route path="/classrooms/:moduleId" element={<ClassFeed />} />
          <Route path="/classrooms/:moduleId/people" element={<ClassroomPeople />} />
          <Route path="/classrooms/:moduleId/project/:assignmentId" element={<Class_project />} />
          <Route path="/classrooms/:moduleId/exam/:assignmentId" element={<Exam_Details />} />
          <Route path="/classrooms/:moduleId/notes/:assignmentId" element={<Class_Notes />} />
          <Route path="/classrooms/:moduleId/mock/:interviewId" element={<MockInterviewDetails />} />
          
          {/* Other Routes */}
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/placements" element={<Placement />} />
          
          {/* Profile Routes */}
          <Route path="/profile" element={<ProfileLanding />} />
          <Route path="/profile/courses" element={<ProfileCoursesViewAll />} />
          {/* ===== ATTENDANCE ROUTES ===== */}
        <Route path="/attendance" element={<Attendance />} />
       <Route path="/attendance/rolled" element={<AttendanceRolled />} />
       <Route path="/attendance/rolled/details/:id"element={<AttendanceCourseDetails />}/>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
    </div>
  );
}