import React from "react";

const styles: Record<string, React.CSSProperties> = {
   page: {
    width: "calc(100% - 10cm)",   // ✅ same width logic as other pages
    marginLeft: "1cm",           // ✅ EXACT 10 cm from left
    marginRight: "10cm",
    padding: "20px",
    fontFamily: "sans-serif",
  },

  headerBox: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "18px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  iconCircle: {
    width: "32px",
    height: "32px",
    background: "#fef3c7",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  dropdownArrow: {
    cursor: "pointer",
  },

  feedbackCard: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "20px",
  },

  name: {
    fontWeight: 600,
    marginBottom: "10px",
  },

  feedbackText: {
    fontSize: "14px",
    lineHeight: 1.5,
    whiteSpace: "pre-line",
    marginBottom: "10px",
  },

  ratingRow: {
    fontSize: "18px",
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "8px",
  },

  date: {
    fontSize: "12px",
    color: "#6b7280",
  },

  starFilled: {
    color: "#2563eb", // blue stars like screenshot
  },

  starEmpty: {
    color: "#d1d5db",
  },
};

const FeedbacksPage: React.FC = () => {
  const feedbackData = [
    {
      name: "Anil P",
      review:
        "The instructor demonstrated excellent subject knowledge and ensured every student understood the material.\nThey provided practical examples that made learning more relatable.\nA very professional and supportive teaching experience.",
      rating: 4,
      date: "1 Nov, 2025",
    },
    {
      name: "Anil P",
      review:
        "The instructor demonstrated excellent subject knowledge and ensured every student understood the material.\nThey provided practical examples that made learning more relatable.\nA very professional and supportive teaching experience.",
      rating: 4,
      date: "1 Nov, 2025",
    },
  ];

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.headerBox}>
        <div style={styles.headerLeft}>
          <div style={styles.iconCircle}>💬</div>
          <span style={{ fontSize: "18px", fontWeight: 600 }}>Feedbacks</span>
        </div>

        <div style={styles.dropdownArrow}>
          <svg width="22" height="22" viewBox="0 0 24 24">
            <path d="M7 10l5 5 5-5H7z" fill="black" />
          </svg>
        </div>
      </div>

      {/* FEEDBACK CARDS */}
      {feedbackData.map((fb, i) => (
        <div key={i} style={styles.feedbackCard}>
          <div style={styles.name}>{fb.name}</div>

          <div style={styles.feedbackText}>{fb.review}</div>

          {/* Rating */}
          <div style={styles.ratingRow}>
            {fb.rating}.0{" "}
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                style={index < fb.rating ? styles.starFilled : styles.starEmpty}
              >
                ★
              </span>
            ))}
          </div>

          <div style={styles.date}>{fb.date}</div>
        </div>
      ))}
    </div>
  );
};

export default FeedbacksPage;
