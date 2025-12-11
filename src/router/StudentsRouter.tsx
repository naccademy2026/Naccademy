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
import ClassroomPeople from "../pages/MyClassroom/ClassroomPeople"; // ⭐ ADD THIS IMPORT

export default function StudentsRouter() {
  const [activeSection, setActiveSection] = useState("home");
  // ⭐ selectedView can be:
  // number → moduleId
  // project-1
  // exam-2
  // notes-3
  // mock-4
  // people-5 (store moduleId with people)
  const [selectedView, setSelectedView] = useState<string | null>(null);
  const [currentModuleId, setCurrentModuleId] = useState<number | null>(null); // ⭐ ADD THIS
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
                      setCurrentModuleId(moduleId); // ⭐ STORE THE MODULE ID
                    }}
                  />
                ) : selectedView.startsWith("project-") ? (
                  <Class_project assignmentId={id!} onBack={() => setSelectedView(String(currentModuleId))} />
                ) : selectedView.startsWith("exam-") ? (
                  <Exam_Details assignmentId={id!} onBack={() => setSelectedView(String(currentModuleId))} />
                ) : selectedView.startsWith("notes-") ? (
                  <Class_Notes assignmentId={id!} onBack={() => setSelectedView(String(currentModuleId))} />
                ) : selectedView.startsWith("mock-") ? (
                  <MockInterviewDetails />
                ) : selectedView === "people" ? (
                  // ⭐ FIXED: Use actual ClassroomPeople component with currentModuleId
                  <ClassroomPeople
                    moduleId={currentModuleId!}
                    onBack={() => setSelectedView(String(currentModuleId))}
                  />
                ) : (
                  <ClassFeed
                    moduleId={id!}
                    onBack={() => setSelectedView(null)}
                    onShowPeople={() => setSelectedView("people")} // ⭐ THIS NOW WORKS
                    onProjectClick={(id) => setSelectedView(`project-${id}`)} // ⭐ FIXED SYNTAX
                    onExamClick={(id) => setSelectedView(`exam-${id}`)} // ⭐ FIXED SYNTAX
                    onNotesClick={(id) => setSelectedView(`notes-${id}`)} // ⭐ FIXED SYNTAX
                    onMockClick={(id) => setSelectedView(`mock-${id}`)} // ⭐ FIXED SYNTAX
                  />
                )
              }
            />
            <Route path="/classrooms/mock-interview/:id" element={<MockInterviewDetails />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}