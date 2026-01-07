import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import imgJava from "../../../assets/images/image_Java.svg";
import imgSql from "../../../assets/images/image_SDET.svg";

/* ---------------- DATE ---------------- */
const getTodayDate = () => {
  return "31 - Dec - 2025";
};

/* ---------------- DATA ---------------- */
const courses = [
  { title: "JAVA", img: imgJava },
  { title: "SQL", img: imgSql },
];

/* ---------------- MAIN ---------------- */
const Feed = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ---------------- STYLES ---------------- */
  const styles: Record<string, React.CSSProperties> = {
    page: {
      background: "#f9fafb",
      padding: isMobile ? "16px" : "40px",
      minHeight: "100vh",
    },

    headerBox: {
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "14px 16px",
      marginBottom: "16px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },

    headerTitle: {
      fontSize: "15px",
      fontWeight: 600,
      color: "#111827",
    },

    deleteBtn: {
      width: "32px",
      height: "32px",
      borderRadius: "6px",
      border: "none",
      background: "transparent",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    feedBox: {
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      padding: "12px",
    },

    card: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "16px",
      padding: "14px",
      borderRadius: "10px",
      border: "1px solid #e5e7eb",
      marginBottom: "12px",
    },

    image: {
      width: isMobile ? "100%" : "210px",
      height: isMobile ? "160px" : "120px",
      borderRadius: "10px",
      objectFit: "cover",
      flexShrink: 0,
    },

    content: {
      flex: 1,
    },

    label: {
      fontSize: "12px",
      color: "#6b7280",
      marginBottom: "2px",
    },

    courseTitle: {
      fontSize: "14px",
      fontWeight: 600,
      color: "#1e3a8a",
      marginBottom: "6px",
    },

    viewMore: {
      fontSize: "13px",
      fontWeight: 500,
      color: "#1e3a8a",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "4px",
    },

    date: {
      fontSize: "12px",
      color: "#111827",
      marginTop: isMobile ? "8px" : "0",
      textAlign: isMobile ? "right" : "left",
    },

    right: {
      marginLeft: isMobile ? "0" : "auto",
      alignSelf: isMobile ? "flex-end" : "flex-start",
    },
  };

  /* ---------------- CARD ---------------- */
  const FeedCard = ({ course }: any) => {
    const navigate = useNavigate();

    return (
      <div style={styles.card}>
        <img src={course.img} alt={course.title} style={styles.image} />

        <div style={styles.content}>
          <div style={styles.label}>Course Code</div>
          <div style={styles.courseTitle}>{course.title}</div>

          <div
            style={styles.viewMore}
            onClick={() => navigate("/instructor/myfeedHome")}
          >
            View more →
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.date}>{getTodayDate()}</div>
        </div>
      </div>
    );
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.headerBox}>
        <span style={styles.headerTitle}>My Feed</span>

        <button
          style={styles.deleteBtn}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#f3f4f6")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "transparent")
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#111827"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>

      {/* FEED */}
      <div style={styles.feedBox}>
        {courses.map((course, index) => (
          <FeedCard key={index} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
