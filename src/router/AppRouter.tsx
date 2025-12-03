//AppRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";

import StudentRouter from "./StudentsRouter";
import InstructorRouter from "./InstructorsRouter";
import AdminRouter from "./AdminsRouter";

export default function AppRouter() {
  return (
    <Routes>
      {/* Student default home */}
      <Route path="/*" element={<StudentRouter />} />

      {/* Instructor */}
      <Route path="/instructor/*" element={<InstructorRouter />} />

      {/* Admin */}
      <Route path="/admin/*" element={<AdminRouter />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}