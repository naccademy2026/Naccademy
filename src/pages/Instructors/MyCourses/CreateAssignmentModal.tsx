// CreateAssignmentModal.tsx
import React, { useRef, useState } from "react";
import { Bold, Italic, Underline, AlignLeft, List, Type, Link2 } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1200,
  } as React.CSSProperties,
  modal: {
    width: "760px",
    maxWidth: "95%",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "28px 32px 24px",
    boxSizing: "border-box",
    maxHeight: "90vh",
    overflowY: "auto",
  } as React.CSSProperties,
  header: {
    textAlign: "center",
    marginBottom: "24px",
  } as React.CSSProperties,
  headerTitle: {
    fontSize: "24px",
    fontWeight: "600",
    color: "#001f5b",
    margin: 0,
  } as React.CSSProperties,
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  } as React.CSSProperties,
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  } as React.CSSProperties,
  field: {
    display: "flex",
    flexDirection: "column",
  } as React.CSSProperties,
  label: {
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#1f2937",
  } as React.CSSProperties,
  input: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    padding: "10px 12px",
    fontSize: "14px",
    boxSizing: "border-box",
    fontFamily: "inherit",
  } as React.CSSProperties,
  select: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    padding: "10px 12px",
    fontSize: "14px",
    boxSizing: "border-box",
    fontFamily: "inherit",
    backgroundColor: "#ffffff",
    cursor: "pointer",
  } as React.CSSProperties,
  editorContainer: {
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    overflow: "hidden",
  } as React.CSSProperties,
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px",
    backgroundColor: "#f9fafb",
    borderBottom: "1px solid #d3d6e0",
    flexWrap: "wrap",
  } as React.CSSProperties,
  toolbarButton: {
    background: "none",
    border: "1px solid #d3d6e0",
    borderRadius: "4px",
    padding: "6px 8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#6b7280",
    transition: "all 0.2s",
  } as React.CSSProperties,
  toolbarButtonHover: {
    background: "#e5e7eb",
    borderColor: "#001f5b",
    color: "#001f5b",
  } as React.CSSProperties,
  textarea: {
    width: "100%",
    padding: "12px",
    fontSize: "14px",
    minHeight: "200px",
    boxSizing: "border-box",
    border: "none",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
  } as React.CSSProperties,
  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginTop: "24px",
  } as React.CSSProperties,
  btn: {
    minWidth: "140px",
    padding: "10px 28px",
    borderRadius: "22px",
    border: "2px solid transparent",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
  } as React.CSSProperties,
  btnOutline: {
    background: "#ffffff",
    borderColor: "#001f5b",
    color: "#001f5b",
  } as React.CSSProperties,
  btnPrimary: {
    background: "#001f5b",
    color: "#ffffff",
    border: "2px solid #001f5b",
  } as React.CSSProperties,
};

const CreateAssignmentModal: React.FC<Props> = ({ open, onClose }) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [activeCommand, setActiveCommand] = useState<string>("");
  const [formData, setFormData] = useState({
    classroom: "JAVA",
    batch: "",
    createdDate: "",
    dueDate: "",
    title: "",
  });

  if (!open) return null;

  const handleToolbarClick = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    setActiveCommand(command);
  };

  const handleLinkClick = () => {
    const url = window.prompt("Enter URL:");
    if (url) {
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        handleToolbarClick("createLink", "https://" + url);
      } else {
        handleToolbarClick("createLink", url);
      }
    }
  };

  const handleHeadingClick = () => {
    const dialog = window.prompt("Select heading level (1-6):");
    if (dialog) {
      const level = Math.min(Math.max(parseInt(dialog), 1), 6);
      handleToolbarClick("formatBlock", `<h${level}>`);
    }
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const descriptionHtml = editorRef.current?.innerHTML || "";
    console.log("Form data:", { ...formData, description: descriptionHtml });
    // TODO: send to backend
  };

  const getButtonStyle = (command: string) => ({
    ...styles.toolbarButton,
    ...(activeCommand === command && styles.toolbarButtonHover),
  });

  return (
    <div style={styles.backdrop} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>Create Assignment</h2>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Classroom</label>
              <input 
                type="text" 
                value={formData.classroom}
                disabled 
                style={styles.input} 
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Batch Code</label>
              <select 
                style={styles.select}
                value={formData.batch}
                onChange={(e) => setFormData({...formData, batch: e.target.value})}
              >
                <option>Select Batch</option>
                <option>Batch 1</option>
                <option>Batch 2</option>
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Created Date</label>
              <input 
                type="text" 
                placeholder="dd/mm/yyyy"
                value={formData.createdDate}
                onChange={(e) => setFormData({...formData, createdDate: e.target.value})}
                style={styles.input} 
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Due Date</label>
              <input 
                type="text" 
                placeholder="dd/mm/yyyy"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                style={styles.input} 
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input 
              type="text" 
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              style={styles.input} 
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <div style={styles.editorContainer}>
              <div style={styles.toolbar}>
                <button 
                  style={getButtonStyle("createLink")}
                  type="button"
                  onClick={handleLinkClick}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  title="Add Link (Ctrl+K)"
                >
                  <Link2 size={16} />
                </button>

                <button 
                  style={getButtonStyle("bold")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={() => handleToolbarClick("bold")}
                  title="Bold (Ctrl+B)"
                >
                  <Bold size={16} />
                </button>

                <button 
                  style={getButtonStyle("italic")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={() => handleToolbarClick("italic")}
                  title="Italic (Ctrl+I)"
                >
                  <Italic size={16} />
                </button>

                <button 
                  style={getButtonStyle("underline")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={() => handleToolbarClick("underline")}
                  title="Underline (Ctrl+U)"
                >
                  <Underline size={16} />
                </button>

                <button 
                  style={getButtonStyle("justifyLeft")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={() => handleToolbarClick("justifyLeft")}
                  title="Align Left"
                >
                  <AlignLeft size={16} />
                </button>

                <button 
                  style={getButtonStyle("insertUnorderedList")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={() => handleToolbarClick("insertUnorderedList")}
                  title="Bullet List"
                >
                  <List size={16} />
                </button>

                <button 
                  style={getButtonStyle("formatBlock")}
                  type="button"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e5e7eb";
                    e.currentTarget.style.borderColor = "#001f5b";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "#d3d6e0";
                  }}
                  onClick={handleHeadingClick}
                  title="Text Heading Level"
                >
                  <Type size={16} />
                </button>
              </div>
              <div
                ref={editorRef}
                contentEditable
                style={styles.textarea}
                suppressContentEditableWarning
                data-placeholder="Enter the text or Upload the file/s."
              />
            </div>
          </div>

          <div style={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              style={{ ...styles.btn, ...styles.btnOutline }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ ...styles.btn, ...styles.btnPrimary }}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAssignmentModal;
