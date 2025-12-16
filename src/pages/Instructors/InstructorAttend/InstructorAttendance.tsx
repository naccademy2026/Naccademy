// File: src/pages/Instructors/InstructorAttend/InstructorAttendance.tsx

import React, { useState } from "react";
import { Link } from "react-router-dom";

import imgTesting from "/src/assets/images/image_java.svg";
import imgSql from "/src/assets/images/image_SDET.svg";

interface Course {
  title: string;
  img: string;
  date: string;
  code: string;
}

// Format: 22 - Aug - 2025
const getFormattedDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };
  return date.toLocaleDateString("en-GB", options).replace(/ /g, " - ");
};

// ✅ Always present date
const getDynamicCourses = (): Course[] => {
  const today = new Date();
  const formattedToday = getFormattedDate(today);

  return [
    {
      title: "JAVA",
      img: imgTesting,
      date: formattedToday,
      code: "JAVA",
    },
    {
      title: "SQL",
      img: imgSql,
      date: formattedToday,
      code: "SQL",
    },
  ];
};

const InstructorAttendance: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(getDynamicCourses());

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete attendance?")) {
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

      {courses.length === 0 && (
        <p style={{ color: "#6b7280" }}>No attendance available</p>
      )}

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
            src={course.img}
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
