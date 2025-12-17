import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MergedHeader from "../components/layout/header/header_Navbar";
import Sidebar from "../components/layout/default_Sidebar/sidebar";
import Home from "../pages/Home/home_Landing";
import Enroled_Explore from "../pages/ExploreCourses/Enroled_Explore";
import MyClassrooms from "../pages/MyClassroom/Class_Room";
import ClassFeed from "../pages/MyClassroom/ClassFeed";
import Class_project from "../pages/MyClassroom/Class_project";
import Exam_Details from "../pages/MyClassroom/Exam_Details";
import Class_Notes from "../pages/MyClassroom/Class_Notes";
import MockInterviewDetails from "../pages/MyClassroom/Mock_Interview";
import ClassroomPeople from "../pages/MyClassroom/ClassroomPeople";
import CourseDetails from "../pages/ExploreCourses/CourseDetails";
import ClassRoom from "../pages/MyClassroom/Class_Room";
import Placement from "../pages/Placements/Placement";
import ProfileLanding from "../pages/Profile/profile_Landing";
import ProfileCoursesViewAll from "../pages/Profile/profile_CoursesViewAll";

/* ===== Attendance ===== */
import Attendance from "../pages/Attendance/Attendance";
import AttendanceRolled from "../pages/Attendance/AttendanceRolled";
import AttendanceCourseDetails from "../pages/Attendance/AttendanceCourseDetails";


export default function StudentsRouter() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedView, setSelectedView] = useState<string | null>(null);
  const [currentModuleId, setCurrentModuleId] = useState<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveSection(path || "home");
  }, [location.pathname]);

  // ⭐ Extract ID safely
  const extractId = () => {
    if (!selectedView) return null;
    if (!isNaN(Number(selectedView))) {
      return Number(selectedView); // module click
    }
    if (selectedView.includes("-")) {
      return Number(selectedView.split("-")[1]); // project-1 → 1
    }
    return null;
  };

  const id = extractId();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <MergedHeader />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 overflow-auto" style={{ marginLeft: "280px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/explore" element={<Enroled_Explore />} />

            {/* CLASSROOM ROUTES */}
            <Route
              path="/classrooms"
              element={
                selectedView === null ? (
                  <MyClassrooms
                    onModuleClick={(moduleId) => {
                      setSelectedView(String(moduleId));
                      setCurrentModuleId(moduleId);
                    }}
                  />
                ) : selectedView.startsWith("project-") ? (
                  <Class_project 
                    assignmentId={id!} 
                    onBack={() => setSelectedView(String(currentModuleId))} 
                  />
                ) : selectedView.startsWith("exam-") ? (
                  <Exam_Details 
                    assignmentId={id!} 
                    onBack={() => setSelectedView(String(currentModuleId))} 
                  />
                ) : selectedView.startsWith("notes-") ? (
                  <Class_Notes 
                    assignmentId={id!} 
                    onBack={() => setSelectedView(String(currentModuleId))} 
                  />
                ) : selectedView.startsWith("mock-") ? (
                  <MockInterviewDetails />
                ) : selectedView === "people" ? (
                  <ClassroomPeople
                    moduleId={currentModuleId!}
                    onBack={() => setSelectedView(String(currentModuleId))}
                  />
                ) : (
                  <ClassFeed
                    moduleId={id!}
                    onBack={() => setSelectedView(null)}
                    onShowPeople={() => setSelectedView("people")}
                    onProjectClick={(id) => setSelectedView(`project-${id}`)}
                    onExamClick={(id) => setSelectedView(`exam-${id}`)}
                    onNotesClick={(id) => setSelectedView(`notes-${id}`)}
                    onMockClick={(id) => setSelectedView(`mock-${id}`)}
                  />
                )
              }
            />
            <Route path="/profile" element={<ProfileLanding />} />
            <Route path="/profile/courses" element={<ProfileCoursesViewAll />} />
            <Route path="/classrooms/mock-interview/:id" element={<MockInterviewDetails />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/explore" element={<CourseDetails />} />
            <Route path="/classrooms" element={<ClassRoom />} />
            <Route path="/attendance" element={<Attendance />} />
          
            <Route path="/attendance/rolled" element={<AttendanceRolled />} />
            <Route path="/attendance/rolled/details/:id" element={<AttendanceCourseDetails />}/>

            <Route path="/placements" element={<Placement />} />
            <Route path="/profile" element={<ProfileLanding />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
            <Route path="/profile" element={<ProfileLanding />} />
            <Route path="/profile/courses" element={<ProfileCoursesViewAll />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}