import React, { useState } from "react";
import CreateAssignmentPage from "./CreateAssignmentPage"; // IMPORT POPUP

const styles: Record<string, React.CSSProperties> = {
  page: {
    width: "100%",
    maxWidth: "900px",
    margin: "0 auto",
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

  reviewArrow: {
    cursor: "pointer",
    fontSize: "18px",
  },
};

const AssignmentsPage: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [showCreate, setShowCreate] = useState(false); // POPUP STATE

  const rows = [
    { id: 1, title: "Title", code: "Code", created: "dd/mm/yyyy", due: "dd/mm/yyyy" },
    { id: 2, title: "Title", code: "Code", created: "dd/mm/yyyy", due: "dd/mm/yyyy" },
    { id: 3, title: "Title", code: "Code", created: "dd/mm/yyyy", due: "dd/mm/yyyy" },
    { id: 4, title: "Title", code: "Code", created: "dd/mm/yyyy", due: "dd/mm/yyyy" },
  ];

  return (
    <div style={styles.page}>
      {/* Header */}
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

      {/* Table Box */}
      <div style={styles.tableBox}>
        {/* Action Icons */}
        <div style={styles.actionRow}>
          {/* PLUS BUTTON OPENS POPUP */}
          <span style={styles.actionIcon} onClick={() => setShowCreate(true)}>＋</span>

          <span style={styles.actionIcon} onClick={() => alert("Sort clicked")}>⇅</span>
          <span style={styles.actionIcon} onClick={() => alert("Delete clicked")}>🗑️</span>
        </div>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Sl No.</th>
              <th style={styles.th}>Assignment</th>
              <th style={styles.th}>Batch Code</th>
              <th style={styles.th}>Created Date</th>
              <th style={styles.th}>Due Date</th>
              <th style={styles.th}>Review</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td style={styles.td}>{row.id}</td>
                <td style={styles.td}>{row.title}</td>
                <td style={styles.td}>{row.code}</td>
                <td style={styles.td}>{row.created}</td>
                <td style={styles.td}>{row.due}</td>

                <td style={styles.td}>
                  <span
                    style={styles.reviewArrow}
                    onClick={() => alert("Review row " + row.id)}
                  >
                    →
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SHOW POPUP IF TRUE */}
      {showCreate && <CreateAssignmentPage onClose={() => setShowCreate(false)} />}
    </div>
  );
};

export default AssignmentsPage;
