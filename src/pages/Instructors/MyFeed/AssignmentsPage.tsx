import React, { useState } from "react";
import CreateAssignmentPage from "./CreateAssignmentPage";

const styles: Record<string, React.CSSProperties> = {
  page: {
    width: "calc(100% - 10cm)",
    marginLeft: "1cm",
    marginRight: "10cm",
    padding: "20px",
    background: "#f9fafb",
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
    width: "40px",
    height: "40px",
    background: "#fdebc8",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    width: "20px",
    height: "20px",
  },

  title: {
    fontSize: "20px",
    fontWeight: 600,
  },

  dropdownBtn: {
    cursor: "pointer",
  },

  tableBox: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "25px 20px",
  },

  reviewHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "12px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },

  th: {
    textAlign: "left",
    paddingBottom: "12px",
    color: "#444",
    fontWeight: 600,
  },

  td: {
    padding: "12px 0",
    color: "#444",
    borderBottom: "1px solid #f1f1f1",
  },

  actionRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "18px",
    marginBottom: "15px",
  },

  actionIcon: {
    cursor: "pointer",
    fontSize: "18px",
  },

  deleteButton: {
    width: "40px",
    height: "40px",
    border: "none",
    backgroundColor: "transparent",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
    padding: 0,
  },

  reviewArrow: {
    cursor: "pointer",
    fontSize: "18px",
  },
};

const AssignmentsPage: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const rows = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

  return (
    <div style={styles.page}>
      {/* Assignments Header */}
      <div style={styles.headerBox}>
        <div style={styles.headerLeft}>
          <div style={styles.iconCircle}>
            <img src="/icons/assign.svg" style={styles.icon} />
          </div>
          <span style={styles.title}>Assignments</span>
        </div>

        <div style={styles.dropdownBtn} onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M7 10l5 5 5-5H7z" />
          </svg>
        </div>
      </div>

      {/* Review Table */}
      <div style={styles.tableBox}>
       

        <div style={styles.actionRow}>
          <span style={styles.actionIcon} onClick={() => setShowCreate(true)}>
            ＋
          </span>
          <span style={styles.actionIcon}>⇅</span>
          <button style={styles.deleteButton}>🗑</button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sl No.</th>
              <th style={styles.th}>Submitted by</th>
              <th style={styles.th}>Assignment</th>
              <th style={styles.th}>Submitted on</th>
              <th style={styles.th}>Review Date</th>
              <th style={styles.th}>Comments</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td style={styles.td}>{row.id}</td>
                <td style={styles.td}>Name</td>
                <td style={styles.td}>Name</td>
                <td style={styles.td}>dd/mm/yyyy</td>
                <td style={styles.td}>dd/mm/yyyy</td>
                <td style={styles.td}>Text</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <CreateAssignmentPage onClose={() => setShowCreate(false)} />
      )}
    </div>
  );
};

export default AssignmentsPage;
