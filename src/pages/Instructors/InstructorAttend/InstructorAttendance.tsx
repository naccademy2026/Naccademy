// File: src/pages/Instructors/InstructorAttend/InstructorAttendance.tsx

import React from "react";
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

const getDynamicCourses = (): Course[] => {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  return [
    {
      title: "JAVA",
      img: imgTesting,
      date: getFormattedDate(today),
      code: "JAVA",
    },
    {
      title: "SQL",
      img: imgSql,
      date: getFormattedDate(yesterday),
      code: "SQL",
    },
  ];
};

const InstructorAttendance: React.FC = () => {
  const courses = getDynamicCourses();

  return (
    <div className="attendance-container" style={{ padding: "25px" }}>
      <h2 className="title" style={{ marginBottom: "20px" }}>
        My Attendance
      </h2>

      {courses.map((course, index) => (
        <div
          key={index}
          className="attendance-card"
          style={{
            display: "flex",
            gap: "20px",
            padding: "20px",
            borderRadius: "15px",
            border: "1px solid #ddd",
            marginBottom: "20px",
            background: "#fff",
            alignItems: "center",
          }}
        >
          <img
            src={course.img}
            className="course-img"
            style={{
              width: "260px",
              height: "150px",
              borderRadius: "12px",
              objectFit: "cover",
            }}
          />

          <div className="course-details" style={{ flexGrow: 1 }}>
            <div
              className="course-header"
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "gray",
              }}
            >
              <span>Course Code</span>
              <span>{course.date}</span>
            </div>

            <h3
              className="course-title"
              style={{ margin: "10px 0", color: "#002B5B" }}
            >
              {course.title}
            </h3>

            <Link
              to={`/instructor/attendance/${course.code}`}
              className="view-more"
              style={{
                color: "#002B5B",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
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