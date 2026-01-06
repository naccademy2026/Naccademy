//AppRouter.tsx

import { Routes, Route, Navigate } from "react-router-dom";

import StudentRouter from "./StudentsRouter";
import InstructorRouter from "./InstructorsRouter";
import AdminRouter from "./AdminsRouter";
import Login from "../pages/Auth/Login";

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
      <Route path="/admin/*" element={<AdminRouter />} />
      {/* Student */}
      <Route path="/*" element={<StudentRouter />} />
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}