//AppRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";

import StudentRouter from "./StudentsRouter";
import InstructorRouter from "./InstructorsRouter";
import AdminRouter from "./AdminsRouter";

export default function AppRouter() {
  return (
    <Routes>
      {/* Instructor */}
      <Route path="/instructor/*" element={<InstructorRouter />} />

      {/* Admin */}
      <Route path="/admin/*" element={<AdminRouter />} />
      {/* Student */}
      <Route path="/*" element={<StudentRouter />} />
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}