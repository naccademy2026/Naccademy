import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* -----------------------------------------------------
   STYLES
----------------------------------------------------- */
const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    maxWidth: "850px",
    margin: "0 auto",
    padding: "30px 20px",
    background: "#f9fafb",
  },

  headerBox: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    fontSize: "22px",
    fontWeight: 600,
    color: "#111",
  },

  dropdown: {
    display: "flex",
    alignItems: "center",
    background: "#f3f4f6",
    padding: "8px 16px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    fontSize: "14px",
    gap: "6px",
    position: "relative",
  },

  dropdownMenu: {
    position: "absolute",
    top: "44px",
    right: 0,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
    overflow: "hidden",
    zIndex: 10,
  },

  dropdownItem: {
    padding: "10px 18px",
    fontSize: "14px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  contentBox: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "22px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  card: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "18px 20px",
    background: "#ffffff",
    cursor: "pointer",
  },

  iconCircle: {
    width: "44px",
    height: "44px",
    background: "#fdebc8",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "16px",
    fontWeight: 600,
    color: "#111",
    flexShrink: 0,
  },

  label: {
    fontSize: "16px",
    color: "#111",
    fontWeight: 500,
  },
};

/* -----------------------------------------------------
   DATA
----------------------------------------------------- */
type FilterType =
  | "All"
  | "Assignments"
  | "Mock Interview"
  | "Materials"
  | "Feedbacks";

const items = [
  { title: "Assignments", path: "/instructor/assignments", category: "Assignments" },
  { title: "Mock Interview", path: "/instructor/mock-interview", category: "Mock Interview" },
  { title: "Materials", path: "/instructor/materials", category: "Materials" },
  { title: "Feedbacks", path: "/instructor/feedbacks", category: "Feedbacks" },
];

/* -----------------------------------------------------
   COMPONENT
----------------------------------------------------- */
const MyFeed: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>("All");
  const [open, setOpen] = useState(false);

  const filteredItems =
    filter === "All"
      ? items
      : items.filter((item) => item.category === filter);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.headerBox}>
        <span style={styles.title}>My Feed</span>

        <div style={styles.dropdown} onClick={() => setOpen(!open)}>
          <span>{filter}</span>
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path d="M7 10l5 5 5-5H7z" />
          </svg>
          
          {open && (
            <div style={styles.dropdownMenu}>
              {["All", "Assignments", "Mock Interview", "Materials", "Feedbacks"].map(
                (f) => (
                  <div
                    key={f}
                    style={styles.dropdownItem}
                    onClick={() => {
                      setFilter(f as FilterType);
                      setOpen(false);
                    }}
                  >
                    {f}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Feed Cards */}
      <div style={styles.contentBox}>
        {filteredItems.map((item) => (
          <div
            key={item.title}
            style={styles.card}
            onClick={() => navigate(item.path)}
          >
            {/* ✅ ONLY FIRST LETTER */}
            <div style={styles.iconCircle}>
              {item.title.charAt(0)}
            </div>

            {/* ✅ FULL TITLE */}
            <span style={styles.label}>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyFeed;
