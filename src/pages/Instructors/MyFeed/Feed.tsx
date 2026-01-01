import React from "react";
import { useNavigate } from "react-router-dom";

import imgTesting from "../../../assets/images/image_Java.svg";
import imgSql from "../../../assets/images/image_SDET.svg";

/* -----------------------------------------------------
   TODAY DATE FORMAT (22 - Aug - 2025)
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
   STYLES (MATCH ASSIGNMENTS PAGE)
----------------------------------------------------- */
const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    border: "1px solid #e5e5e5",
    maxWidth: "950px",
    margin: "0 auto",
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  title: {
    fontSize: "28px",
    fontWeight: 700,
  },

  iconDelete: {
    cursor: "pointer",
    fontSize: "20px",
  },

  cardContainer: {
    border: "1px solid #e3e3e3",
    borderRadius: "20px",
    padding: "20px",
    background: "#fff",
  },

  card: {
    display: "flex",
    gap: "20px",
    padding: "20px 0",
    borderBottom: "1px solid #f1f1f1",
  },

  image: {
    width: "300px",
    height: "180px",
    borderRadius: "15px",
    objectFit: "cover",
  },

  content: {
    flex: 1,
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },

  label: {
    color: "#444",
    fontSize: "15px",
  },

  date: {
    fontSize: "15px",
    color: "#000",
  },

  courseTitle: {
    margin: "10px 0",
    fontSize: "20px",
    fontWeight: 700,
    color: "#002B5B",
  },

  viewMore: {
    display: "inline-block",
    marginTop: "6px",
    color: "#002B5B",
    fontWeight: 600,
    cursor: "pointer",
    borderBottom: "2px solid #002B5B",
    paddingBottom: "3px",
  },
};

/* -----------------------------------------------------
   DATA
----------------------------------------------------- */
interface Course {
  title: string;
  img: string;
  code: string;
}

const courses: Course[] = [
  {
    title: "JAVA",
    img: imgTesting,
    code: "JAVA",
  },
  {
    title: "SQL",
    img: imgSql,
    code: "SQL",
  },
];

/* -----------------------------------------------------
   COMPONENT
----------------------------------------------------- */
const FeedCards: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.headerRow}>
        <h2 style={styles.title}>My Feed</h2>
        <div style={styles.iconDelete}>🗑️</div>
      </div>

      {/* Feed Cards */}
      <div style={styles.cardContainer}>
        {courses.map((course, index) => (
          <div key={index} style={styles.card}>
            <img src={course.img} alt={course.title} style={styles.image} />

            <div style={styles.content}>
              <div style={styles.topRow}>
                <span style={styles.label}>Course Code</span>
                {/* ✅ PRESENT DATE */}
                <span style={styles.date}>{getTodayDate()}</span>
              </div>

              <h3 style={styles.courseTitle}>{course.title}</h3>

              <span
                style={styles.viewMore}
                onClick={() => navigate("/instructor/myfeedHome")}
              >
                View more →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedCards;
