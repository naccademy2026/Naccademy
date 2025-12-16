import React from "react";

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  box: {
    width: "800px",
    background: "#fff",
    borderRadius: "14px",
    padding: "30px 40px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  },

  heading: {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: 600,
    color: "#0d2a57",
    marginBottom: "28px",
  },

  row: {
    display: "flex",
    gap: "24px",
    marginBottom: "18px",
  },

  inputGroup: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#333",
  },

  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    fontSize: "14px",
  },

  select: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    fontSize: "14px",
    appearance: "none",
  },

  fullInput: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    fontSize: "14px",
    marginBottom: "18px",
  },

  editorBox: {
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    background: "#f9fafb",
    padding: "12px",
    minHeight: "160px",
    marginBottom: "12px",
    fontSize: "14px",
    outline: "none",
  },

  placeholder: {
    color: "#9ca3af",
  },

  toolbar: {
    display: "flex",
    gap: "16px",
    padding: "10px 14px",
    borderTop: "1px solid #e5e7eb",
    fontSize: "14px",
    color: "#444",
  },

  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "28px",
    marginTop: "30px",
  },

  cancelBtn: {
    padding: "10px 36px",
    borderRadius: "25px",
    border: "1px solid #0d2a57",
    background: "#fff",
    color: "#0d2a57",
    fontSize: "15px",
    cursor: "pointer",
  },

  saveBtn: {
    padding: "10px 36px",
    borderRadius: "25px",
    background: "#0d2a57",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
  },
};

const CreateAssignmentPage: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const placeholderText = "Enter the text or Upload the file/s.";

  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        <div style={styles.heading}>Create Assignment</div>

        {/* Row 1 */}
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Classroom</label>
            <input style={styles.input} defaultValue="JAVA" />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Batch Code</label>
            <select style={styles.select}>
              <option>Select Batch</option>
            </select>
          </div>
        </div>

        {/* Row 2 */}
        <div style={styles.row}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Created Date</label>
            <input style={styles.input} type="date" />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Due Date</label>
            <input style={styles.input} type="date" />
          </div>
        </div>

        {/* Title */}
        <label style={styles.label}>Title</label>
        <input style={styles.fullInput} placeholder="Title" />

        {/* Description */}
        <label style={styles.label}>Description</label>
        <div
          style={{ ...styles.editorBox, ...styles.placeholder }}
          contentEditable
          suppressContentEditableWarning
          onFocus={(e) => {
            if (e.currentTarget.innerText === placeholderText) {
              e.currentTarget.innerText = "";
              e.currentTarget.style.color = "#000";
            }
          }}
          onBlur={(e) => {
            if (e.currentTarget.innerText.trim() === "") {
              e.currentTarget.innerText = placeholderText;
              e.currentTarget.style.color = "#9ca3af";
            }
          }}
        >
          {placeholderText}
        </div>

        {/* Toolbar */}
        <div style={styles.toolbar}>
          <span>📎</span>
          <b>B</b>
          <i>I</i>
          <u>U</u>
          <span>≡</span>
          <span>≣</span>
          <span>Tt+</span>
        </div>

        {/* Actions */}
        <div style={styles.actions}>
          <button style={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
          <button style={styles.saveBtn}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default CreateAssignmentPage;
