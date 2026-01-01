import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { attendanceData } from "../../../data/data";
import DeleteIcon from "../../../assets/icons/state_Deleteicon.svg";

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
   DATE
----------------------------------------------------- */
const getTodayDate = (): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  return new Date()
    .toLocaleDateString("en-GB", options)
    .replace(/ /g, " - ");
};

/* -----------------------------------------------------
   PAGE
----------------------------------------------------- */
const InstructorAttendance: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(
    attendanceData.courses
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDelete = () => {
    if (window.confirm("Delete all attendance?")) {
      setCourses([]);
    }
  };

  /* -----------------------------------------------------
     STYLES (DESKTOP SAME, MOBILE ADDED)
  ----------------------------------------------------- */
  const styles: Record<string, React.CSSProperties> = {
    container: {
      width: isMobile ? "100%" : "calc(100% - 10cm)",
      marginLeft: isMobile ? "0" : "1cm",
      marginRight: isMobile ? "0" : "10cm",
      padding: isMobile ? "16px" : "30px 20px",
      background: "#f9fafb",
    },

    headerBox: {
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: isMobile ? "14px 16px" : "18px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },

    title: {
      fontSize: isMobile ? "16px" : "22px",
      fontWeight: 600,
      color: "#111",
    },

    contentBox: {
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: isMobile ? "14px" : "22px",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },

    card: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
      gap: "16px",
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "18px 20px",
      background: "#ffffff",
    },

    image: {
      width: isMobile ? "100%" : "150px",
      height: isMobile ? "160px" : "95px",
      borderRadius: "12px",
      objectFit: "cover",
      flexShrink: 0,
    },

    metaRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "12px",
      color: "#6b7280",
      marginBottom: "6px",
    },

    courseTitle: {
      fontSize: isMobile ? "14px" : "16px",
      fontWeight: 600,
      color: "#111",
      marginBottom: "8px",
    },

    link: {
      fontSize: "14px",
      fontWeight: 500,
      color: "#2563eb",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
    },
  };

  /* -----------------------------------------------------
     CARD
  ----------------------------------------------------- */
  const AttendanceCard: React.FC<{ course: Course }> = ({ course }) => {
    return (
      <div style={styles.card}>
        <img
          src={course.image}
          alt={course.title}
          style={styles.image}
        />

        <div style={{ flex: 1, width: "100%" }}>
          <div style={styles.metaRow}>
            <span>Course Code</span>
            <span>{getTodayDate()}</span>
          </div>

          <div style={styles.courseTitle}>{course.title}</div>

          <Link
            to={`/instructor/attendance/${course.code}`}
            style={styles.link}
          >
            View more →
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.headerBox}>
        <span style={styles.title}>My Attendance</span>

        <button
          onClick={handleDelete}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            padding: "6px",
          }}
        >
          <img
            src={DeleteIcon}
            alt="Delete"
            style={{ width: "18px", height: "18px" }}
          />
        </button>
      </div>

      {/* Content */}
      <div style={styles.contentBox}>
        {courses.map((course, index) => (
          <AttendanceCard key={index} course={course} />
        ))}

        {courses.length === 0 && (
          <p style={{ color: "#6b7280" }}>
            No attendance available
          </p>
        )}
      </div>
    </div>
  );
};

export default InstructorAttendance;
