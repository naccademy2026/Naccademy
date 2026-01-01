import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* -----------------------------------------------------
   ICON IMPORTS (UPDATED AS REQUESTED)
----------------------------------------------------- */
import assignmentIcon from "../../../assets/icons/state_Assignments.svg";
import feedbackIcon from "../../../assets/icons/state_Feedbackicon.svg";
import materialsIcon from "../../../assets/icons/state_materials.svg";
import mockInterviewIcon from "../../../assets/icons/state_mockinterview.svg";

/* -----------------------------------------------------
   STYLES
----------------------------------------------------- */
const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "calc(100% - 10cm)",
    marginLeft: "1cm",
    marginRight: "10cm",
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
    flexShrink: 0,
  },

  icon: {
    width: "22px",
    height: "22px",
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

interface FeedItem {
  title: string;
  path: string;
  category: FilterType;
  icon: string;
}

const items: FeedItem[] = [
  {
    title: "Assignments",
    path: "/instructor/assignments",
    category: "Assignments",
    icon: assignmentIcon,
  },
  {
    title: "Mock Interview",
    path: "/instructor/mock-interview",
    category: "Mock Interview",
    icon: mockInterviewIcon, // ✅ updated
  },
  {
    title: "Materials",
    path: "/instructor/materials",
    category: "Materials",
    icon: materialsIcon, // ✅ updated
  },
  {
    title: "Feedbacks",
    path: "/instructor/feedbacks",
    category: "Feedbacks",
    icon: feedbackIcon,
  },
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
              {[
                "All",
                "Assignments",
                "Mock Interview",
                "Materials",
                "Feedbacks",
              ].map((f) => (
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
              ))}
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
            <div style={styles.iconCircle}>
              <img
                src={item.icon}
                alt={item.title}
                style={styles.icon}
              />
            </div>

            <span style={styles.label}>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyFeed;
