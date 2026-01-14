//AppRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";

import StudentRouter from "./StudentsRouter";
import InstructorRouter from "./InstructorsRouter";
import AdminRouter from "./AdminsRouter";
import Login from "../pages/Auth/Login";
import ComingSoon from "../components/common/ComingSoon";

export default function AppRouter() {
   const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // "INSTRUCTOR"
  return (
    <Routes>
      {/* 🔓 Login */}
      <Route path="/login" element={<Login />} />
      {/* 🔐 Instructor (Protected) */}
      <Route
        path="/instructor/*"
        element={
          token && role === "INSTRUCTOR" ? (
            <InstructorRouter />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />


      {/* Admin */}
      <Route path="/community" element={<ComingSoon title="Community" description="This section will be available soon. Stay tuned!" />} />
      <Route path="/community/*" element={<ComingSoon title="Community" description="This section will be available soon. Stay tuned!" />} />

      {/* Abyasa (top-level) */}
      <Route path="/abyasa" element={<ComingSoon title="Abyasa" description="Abyasa is coming soon — stay tuned!" />} />
      <Route path="/abyasa/*" element={<ComingSoon title="Abyasa" description="Abyasa is coming soon — stay tuned!" />} />
      <Route path="/abhyasa" element={<ComingSoon title="Abyasa" description="Abyasa is coming soon — stay tuned!" />} />
      <Route path="/abhyasa/*" element={<ComingSoon title="Abyasa" description="Abyasa is coming soon — stay tuned!" />} />

      {/* Abyasa child routes (swapped) */}
      {/* Practice now contains: Website, API, Leaderboard */}
      <Route path="/abyasa/practice/daily" element={<ComingSoon title="Website" description="Website coming soon." />} />
      <Route path="/abyasa/practice/archive" element={<ComingSoon title="API" description="API coming soon." />} />
      <Route path="/abyasa/practice/leaderboard" element={<ComingSoon title="SQL" description="SQL coming soon." />} />
      <Route path="/abyasa/practice/*" element={<ComingSoon title="Practice" description="Practice section coming soon." />} />

      {/* Quiz of the Day now contains: Tech, Coding */}
      <Route path="/abyasa/quiz-of-the-day/tech" element={<ComingSoon title="Tech" description="Tech practice coming soon." />} />
      <Route path="/abyasa/quiz-of-the-day/coding" element={<ComingSoon title="Coding" description="Coding practice coming soon." />} />
      <Route path="/abyasa/quiz-of-the-day/*" element={<ComingSoon title="Quiz of the Day" description="Quiz of the Day coming soon." />} />

      {/* nCareer top-level */}
      <Route path="/ncareer" element={<ComingSoon title="nCareer" description="nCareer is coming soon." />} />
      <Route path="/ncareer/*" element={<ComingSoon title="nCareer" description="nCareer is coming soon." />} />
      <Route path="/ncareer/jobs" element={<ComingSoon title="Jobs" description="Jobs coming soon." />} />
      <Route path="/ncareer/interview-questions/general" element={<ComingSoon title="General Questions" description="General interview questions coming soon." />} />
      <Route path="/ncareer/interview-questions/latest" element={<ComingSoon title="Latest Questions" description="Latest interview questions coming soon." />} />
      <Route path="/ncareer/bowizzy" element={<ComingSoon title="BoWizzy" description="BoWizzy coming soon." />} />
      <Route path="/ncareer/nstore" element={<ComingSoon title="nStore" description="nStore coming soon." />} />

      <Route path="/admin/*" element={<AdminRouter />} />
      {/* Student */}
      <Route path="/*" element={<StudentRouter />} />
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}