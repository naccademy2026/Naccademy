import React, { useState } from "react";
import { Link } from "react-router-dom";
import { attendanceData } from "../../../data/data";

/* -----------------------------------------------------
   TYPES
----------------------------------------------------- */
interface Course {
  title: string;
  image: string;
  date: string;
  code: string;
}

/* -----------------------------------------------------
   COMPONENT
----------------------------------------------------- */
const InstructorAttendance: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(
    attendanceData.courses
  );

  /* ✅ CORRECT MOUSE EVENT + DELETE LOGIC */
  const handleDelete = (
    event: React.MouseEvent<HTMLButtonElement>
  ): void => {
    event.preventDefault();

    const confirmed = window.confirm(
      "Are you sure you want to delete all attendance?"
    );

    if (confirmed) {
      setCourses([]);
    }
  };

  return (
    <div className="attendance-container" style={{ padding: "25px" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 className="title">My Attendance</h2>

        <button
          onClick={handleDelete}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "18px",
          }}
          title="Delete Attendance"
        >
          🗑️
        </button>
      </div>

      {/* EMPTY STATE */}
      {courses.length === 0 && (
        <p style={{ color: "#6b7280" }}>
          No attendance available
        </p>
      )}

      {/* COURSES */}
      {courses.map((course, index) => (
        <div
          key={index}
          className="attendance-card"
          style={{
            display: "flex",
            gap: "20px",
            padding: "15px",
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
            marginBottom: "16px",
            background: "#fff",
            alignItems: "center",
          }}
        >
          <img
            src={course.image}
            alt={course.title}
            style={{
              width: "180px",
              height: "110px",
              borderRadius: "12px",
              objectFit: "cover",
            }}
          />

          <div style={{ flexGrow: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
                color: "#6b7280",
              }}
            >
              <span>Course Code</span>
              <span>{course.date}</span>
            </div>

            <h3 style={{ margin: "6px 0", color: "#002B5B" }}>
              {course.title}
            </h3>

            <Link
              to={`/instructor/attendance/${course.code}`}
              style={{
                color: "#002B5B",
                fontWeight: 600,
                textDecoration: "underline",
                fontSize: "14px",
              }}
            >
              View more →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InstructorAttendance;
