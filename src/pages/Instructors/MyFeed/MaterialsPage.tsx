import React, { useState } from "react";
import UploadDocument from "./UploadDocument";

/* ======================
   STYLES
====================== */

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

  sectionHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },

  sectionTitle: {
    fontSize: "17px",
    fontWeight: 600,
  },

  actionRow: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  plusIcon: {
    fontSize: "22px",
    cursor: "pointer",
  },

  sortIcon: {
    fontSize: "18px",
    cursor: "pointer",
  },

  cardGrid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  materialCard: {
    width: "150px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "15px",
    position: "relative",
  },

  dotsMenu: {
    position: "absolute",
    top: "10px",
    right: "10px",
    cursor: "pointer",
  },

  materialImage: {
    width: "100%",
    height: "120px",
    background: "#dbeafe",
    borderRadius: "8px",
    marginBottom: "10px",
  },

  materialTitle: {
    fontWeight: 600,
    fontSize: "14px",
  },

  materialDate: {
    fontSize: "12px",
    color: "#6b7280",
  },

  commentBox: {
    marginTop: "25px",
    padding: "18px",
    background: "#ffffff",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
  },

  addComment: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    marginTop: "10px",
  },
};

/* ======================
   COMPONENT
====================== */

const MaterialsPage: React.FC = () => {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <>
      <div style={styles.page}>
        {/* HEADER */}
        <div style={styles.headerBox}>
          <div style={styles.headerLeft}>
            <div style={styles.iconCircle}>📘</div>
            <span style={{ fontSize: "18px", fontWeight: 600 }}>
              Materials
            </span>
          </div>
          <div style={styles.dropdownArrow}>⌄</div>
        </div>

        {/* SECTION HEADER */}
        <div style={styles.sectionHeaderRow}>
          <div style={styles.sectionTitle}>Materials</div>

          <div style={styles.actionRow}>
            <span
              style={styles.plusIcon}
              onClick={() => setShowUpload(true)}
            >
              ＋
            </span>
            <span style={styles.sortIcon}>⇅</span>
          </div>
        </div>

        {/* MATERIAL CARD */}
        <div style={styles.cardGrid}>
          <div style={styles.materialCard}>
            <span style={styles.dotsMenu}>⋮</span>
            <div style={styles.materialImage}></div>
            <div style={styles.materialTitle}>JAVA</div>
            <div style={styles.materialDate}>
              Uploaded on : dd/mm/yyyy
            </div>
          </div>
        </div>

        {/* COMMENTS */}
        <div style={styles.commentBox}>
          <b>Class Comments</b>
          <div style={styles.addComment}>
            <input type="checkbox" />
            <label>Add comment</label>
          </div>
        </div>
      </div>

      {/* UPLOAD MODAL */}
      {showUpload && (
        <UploadDocument onClose={() => setShowUpload(false)} />
      )}
    </>
  );
};

export default MaterialsPage;
