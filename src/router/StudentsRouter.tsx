import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

// Student Layout Components
import MergedHeader from "../components/layout/header/header_Navbar";
import Sidebar from "../components/layout/default_Sidebar/sidebar";

// Student Pages
import Home from "../pages/Home/home_Landing";
import Enroled_Explore from "../pages/ExploreCourses/Enroled_Explore";
import MyClassrooms from "../pages/MyClassroom/Class_Room";
import ClassFeed from "../pages/MyClassroom/ClassFeed";
import ClassroomPeople from "../pages/MyClassroom/ClassroomPeople";
import Attendance from "../pages/Attendance/Attendance";
import Placement from "../pages/Placements/Placement";
import PersonalDetails from "../pages/Placements/Personal_Details";
import ProfileLanding from "../pages/Profile/profile_Landing";
import ProfileCoursesViewAll from "../pages/Profile/profile_CoursesViewAll";

export default function StudentRouter() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);
  const [showPeople, setShowPeople] = useState(false);
  const location = useLocation();

  const routeToSectionMap = {
    "/": "home",
    "/home": "home",
    "/explore": "explore",
    "/classrooms": "classrooms",
    "/attendance": "attendance",
    "/placements": "placements",
    "/profile": "profile",
  };

  useEffect(() => {
    setActiveSection(
      routeToSectionMap[location.pathname as keyof typeof routeToSectionMap] || "home"
    );
  }, [location.pathname]);

  const handleModuleClick = (id: number) => {
    setSelectedModuleId(id);
    setShowPeople(false);
  };

  const handleShowPeople = () => {
    setShowPeople(true);
  };

  const handleBackToFeed = () => {
    setShowPeople(false);
  };

  const handleBackToClassrooms = () => {
    setSelectedModuleId(null);
    setShowPeople(false);
  };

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
            <Route
              path="/classrooms"
              element={
                selectedModuleId === null ? (
                  <MyClassrooms onModuleClick={handleModuleClick} />
                ) : showPeople ? (
                  <ClassroomPeople
                    moduleId={selectedModuleId}
                    onBack={handleBackToFeed}
                  />
                ) : (
                  <ClassFeed
                    moduleId={selectedModuleId}
                    onBack={handleBackToClassrooms}
                    onShowPeople={handleShowPeople}
                  />
                )
              }
            />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/placements" element={<Placement />} />
            <Route path="/placements/personal_details" element={<PersonalDetails />} />
            <Route path="/profile" element={<ProfileLanding />} />
            <Route path="/profile/courses" element={<ProfileCoursesViewAll />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}