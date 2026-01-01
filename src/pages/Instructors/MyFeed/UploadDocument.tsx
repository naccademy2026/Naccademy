import React, { useState } from "react";

/* -----------------------------
   PROPS
------------------------------ */
interface UploadDocumentProps {
  onClose?: () => void; // ✅ OPTIONAL
}

/* -----------------------------
   COMPONENT
------------------------------ */
const UploadDocument: React.FC<UploadDocumentProps> = ({ onClose }) => {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setProgress(86); // demo progress
    }
  };

  const handleUpload = () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    console.log("Uploading:", file.name);

    // ✅ SAFE CLOSE
    onClose?.();
  };

  return (
    <div
      style={styles.overlay}
      onClick={onClose}
    >
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={styles.title}>Upload Documents</h3>

        {/* Upload Box */}
        <label style={styles.uploadBox}>
          <input
            type="file"
            hidden
            onChange={handleFileChange}
          />
          <div style={styles.uploadContent}>
            <img
              src="/upload-illustration.svg"
              alt="upload"
              style={styles.image}
            />
            <p style={styles.uploadText}>
              Upload Document
            </p>
          </div>
        </label>

        {/* File Progress */}
        {file && (
          <div style={styles.fileCard}>
            <div style={styles.fileRow}>
              <span style={styles.fileName}>
                {file.name}
              </span>
              <span style={styles.percent}>
                {progress}%
              </span>
            </div>

            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Buttons */}
        <div style={styles.actions}>
          {onClose && (
            <button
              style={styles.cancelBtn}
              onClick={onClose}
            >
              Cancel
            </button>
          )}

          <button
            style={styles.uploadBtn}
            onClick={handleUpload}
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};
export default UploadDocument;
/* ======================
   STYLES
====================== */

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },

  modal: {
    width: "420px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "20px",
  },

  title: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "16px",
  },

  uploadBox: {
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "20px",
    cursor: "pointer",
  },

  uploadContent: {
    textAlign: "center",
  },

  image: {
    width: "160px",
    marginBottom: "12px",
  },

  uploadText: {
    fontWeight: 500,
  },

  fileCard: {
    marginTop: "16px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "12px",
  },

  fileRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
    fontSize: "14px",
  },

  fileName: {
    fontWeight: 500,
  },

  percent: {
    color: "#6b7280",
  },

  progressBar: {
    height: "6px",
    backgroundColor: "#e5e7eb",
    borderRadius: "4px",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#2563eb",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "20px",
  },

  cancelBtn: {
    padding: "8px 20px",
    borderRadius: "20px",
    border: "1px solid #2563eb",
    backgroundColor: "#ffffff",
    color: "#2563eb",
    cursor: "pointer",
  },

  uploadBtn: {
    padding: "8px 20px",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#0f172a",
    color: "#ffffff",
    cursor: "pointer",
  },
};
