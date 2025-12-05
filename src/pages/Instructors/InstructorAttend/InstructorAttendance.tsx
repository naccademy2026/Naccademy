import React from "react";
import { Link } from "react-router-dom";
import { attendanceData } from "../../../data/data";

const InstructorAttendance: React.FC = () => {
  return (
    <div className="attendance-container" style={{ padding: "25px" }}>
      <h2 className="title" style={{ marginBottom: "20px" }}>
        My Attendance
      </h2>

      {attendanceData.courses.map((course, index) => (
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
            src={course.image}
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
              <span>{course.code}</span>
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