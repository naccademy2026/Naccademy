import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// =====================
// Layout Components
// =====================
import Header from "../components/layout/header/header_Navbar";
import InstructorSidebar from "../components/layout/default_Sidebar/InstructorSidebar";
import { SidebarProvider, useSidebar } from "../components/layout/SidebarProvider";

// =====================
// Pages
// =====================
import InstructorHome from "../pages/Instructors/InstructorHome";
import MyCoursesPage from "../pages/Instructors/MyCourses/MyCoursesPage";
import CourseDetailsPage from "../pages/Instructors/MyCourses/CourseDetailsPage";
import BatchDetailsPage from "../pages/Instructors/MyCourses/BatchDetailsPage";
import ShowPeopleView from "../pages/Instructors/MyCourses/ShowDetailsPage";

import InstructorAttendance from "../pages/Instructors/InstructorAttend/InstructorAttendance";
import CourseAttendanceDetail from "../pages/Instructors/InstructorAttend/CourseAttendanceDetail";
import InstructProfilePage from "../pages/Instructors/ProfilePage";

// =====================
// Feed Pages
// =====================
import MyFeedPage from "../pages/Instructors/MyFeed/Feed";
import MyFeedHomePage from "../pages/Instructors/MyFeed/MyFeedHome";
import AssignmentsPage from "../pages/Instructors/MyFeed/AssignmentsPage";
import MockInterviewPage from "../pages/Instructors/MyFeed/MockInterviewPage";
import MaterialsPage from "../pages/Instructors/MyFeed/MaterialsPage";
import FeedbacksPage from "../pages/Instructors/MyFeed/FeedbacksPage";
import UploadDocument from "../pages/Instructors/MyFeed/UploadDocument";

// =====================
// ROUTER
// =====================
const InstructorRouter: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("home");

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-white flex flex-col">
        {/* HEADER */}
        <Header />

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
      {/* SIDEBAR */}
      <InstructorSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <main className="flex-1 overflow-auto" style={{ marginLeft: isDesktop && isOpen ? "280px" : 0, marginTop: 0, marginBottom: 0 }}>
        <Routes>
          {/* HOME */}
          <Route path="home" element={<InstructorHome />} />

          {/* ATTENDANCE */}
          <Route
            path="attendance/:courseCode"
            element={<CourseAttendanceDetail />}
          />
          <Route
            path="attendance"
            element={<InstructorAttendance />}
          />
          <Route path="/courses" element={<MyCoursesPage />} />
          <Route path="/course/:courseId" element={<CourseDetailsPage />} />
          <Route path="/course/:courseId/batch/:batchCode" element={<BatchDetailsPage />} />
          <Route path="/course/:courseId/people" element={<ShowPeopleView onBack={() => {}} />} />
          <Route path="/course/:courseId/batch/:batchCode/people" element={<ShowPeopleView onBack={() => {}} />} />
          {/* PROFILE */}
          <Route
            path="profile"
            element={<InstructProfilePage />}
          />

          {/* FEED */}
          <Route path="feed" element={<MyFeedPage />} />
          <Route
            path="myfeedHome"
            element={<MyFeedHomePage />}
          />

          {/* FEED SUB-PAGES */}
          <Route
            path="assignments"
            element={<AssignmentsPage />}
          />
          <Route
            path="mock-interview"
            element={<MockInterviewPage />}
          />
          <Route
            path="materials"
            element={<MaterialsPage />}
          />
          <Route
            path="feedbacks"
            element={<FeedbacksPage />}
          />
           <Route
            path="UploadDocument"
            element={<UploadDocument />}
          />

          {/* FALLBACK */}
          <Route
            path="*"
            element={<Navigate to="/instructor/home" replace />}
          />
        </Routes>
      </main>
    </div>
  );
};

export default InstructorRouter;