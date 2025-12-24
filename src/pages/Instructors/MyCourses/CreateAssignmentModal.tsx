// CreateAssignmentModal.tsx
import React, { useEffect, useRef, useState } from "react";
import AttachIcon from "../../../assets/icons/state_Attachicon.svg";
import BoldIcon from "../../../assets/icons/state_Boldicon.svg";
import ItalicIcon from "../../../assets/icons/state_Italicsicon.svg";
import UnderlineIcon from "../../../assets/icons/state_Underlineicon.svg";
import BulletIcon from "../../../assets/icons/state_Pointwiseicon.svg";
import AlignIcon from "../../../assets/icons/state_Alignicon.svg";

import { assignmentBatchCode, getTodayDate } from "../../../data/data";
import CalendarIcon from "../../../assets/icons/state_CalenderIcon.svg";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit?: (assignmentData: {
    title: string;
    description: string;
    createdDate: string;
    dueDate: string;
    attachedFiles: File[];
  }) => void;
  editingAssignment?: {
    id?: number;
    title: string;
    description: string;
    createdDate: string;
    dueDate: string;
    attachedFiles: File[];
  } | null;
  classroom?: string;
  batchCode?: string;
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
    position: "relative",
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
    fontFamily: "inherit",
    boxSizing: "border-box",
  } as React.CSSProperties,

  select: {
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #d3d6e0",
    padding: "10px 12px",
    fontSize: "14px",
    backgroundColor: "#ffffff",
    fontFamily: "inherit",
    cursor: "pointer",
  } as React.CSSProperties,

  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginTop: "24px",
  } as React.CSSProperties,

  btn: {
    minWidth: "133px",
    height: "40px",
    padding: "0px",
    borderRadius: "22px",
    border: "2px solid transparent",
    fontSize: "18px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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

  errorText: {
    fontSize: "12px",
    color: "#dc2626",
    marginTop: "4px",
  } as React.CSSProperties,

  inputError: {
    borderColor: "#dc2626",
  } as React.CSSProperties,
};

const HIGHLIGHT_BG = "#E0E7FF"; // Option B: same color for icon highlight

const CreateAssignmentModal: React.FC<Props> = ({ open, onClose, onSubmit, editingAssignment, classroom = "JAVA", batchCode: propBatchCode }) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    classroom: classroom,
    batch: propBatchCode || assignmentBatchCode || "",
    createdDate: getTodayDate(),
    dueDate: "",
    title: "",
  });

  // UI states
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [errors, setErrors] = useState<{
    title?: string;
    dueDate?: string;
    description?: string;
  }>({});

  // Attached files state
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  // Icon active states
  const [activeIcons, setActiveIcons] = useState({
    bold: false,
    italic: false,
    underline: false,
    bullet: false,
    align: false,
  });

  // alignState cycles left -> center -> right -> left
  const [alignState, setAlignState] = useState<"left" | "center" | "right">(
    "left"
  );
  //Bullet handler
  const handleBulletClick = () => {
    editorRef.current?.focus();

    document.execCommand("insertUnorderedList", false);
    
    setActiveIcons((prev) => ({
      ...prev,
      bullet: !prev.bullet, // toggle highlight
    }));
  };
 
  useEffect(() => {
    // ensure createdDate remains consistent with data.ts if it changes
    setFormData((prev) => ({ ...prev, createdDate: getTodayDate() }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setShowSuccess(false);
      setShowCancelConfirm(false);
      if (editingAssignment) {
        // Edit mode: pre-populate with existing data
        setFormData({
          classroom: classroom,
          batch: propBatchCode || assignmentBatchCode || "",
          createdDate: editingAssignment.createdDate,
          dueDate: editingAssignment.dueDate,
          title: editingAssignment.title,
        });
        setAttachedFiles(editingAssignment.attachedFiles);
        if (editorRef.current) {
          editorRef.current.innerHTML = editingAssignment.description || "<br />";
        }
      } else {
        // Create mode: reset to defaults
        setFormData({
          classroom: classroom,
          batch: propBatchCode || assignmentBatchCode || "",
          createdDate: getTodayDate(),
          dueDate: "",
          title: "",
        });
        setAttachedFiles([]);
        if (editorRef.current) {
          editorRef.current.innerHTML = "<br />";
        }
      }
      setErrors({});
      setActiveIcons({
        bold: false,
        italic: false,
        underline: false,
        bullet: false,
        align: false,
      });
      setAlignState("left");
    }
  }, [open, editingAssignment, classroom, propBatchCode]);
  // Generic apply format (bold/italic/underline/list)
  const applyFormat = (type: "bold" | "italic" | "underline" | "bullet") => {
    editorRef.current?.focus();

    if (type === "bullet") {
      document.execCommand("insertUnorderedList");
      setActiveIcons((prev) => ({ ...prev, bullet: !prev.bullet }));
    } else {
      document.execCommand(type);
      setActiveIcons((prev) => ({ ...prev, [type]: !prev[type] }));
    }
  };
  // Align toggle: cycles and applies formatting. Icon uses same highlight color.
 const handleAlignClick = () => {
  editorRef.current?.focus();

  const next =
    alignState === "left"
      ? "center"
      : alignState === "center"
      ? "right"
      : "left";

  setAlignState(next);

  document.execCommand(
    `justify${next.charAt(0).toUpperCase() + next.slice(1)}`
  );

  setActiveIcons((prev) => ({ ...prev, align: true }));
};

  // Attach file handlers
  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Add file to attachedFiles array
      setAttachedFiles((prev) => [...prev, file]);
    }
    // reset input so same file can be selected again if needed
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Date helper: convert dd/mm/yyyy -> yyyy-mm-dd for input[type=date] min
  const toInputDateFormat = (dateString: string) => {
    if (!dateString) return "";
    const parts = dateString.split("/");
    if (parts.length !== 3) return "";
    const [dd, mm, yyyy] = parts;
    return `${yyyy}-${mm}-${dd}`;
  };

  // Save handler with success overlay for 3 seconds
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: { title?: string; dueDate?: string; description?: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.dueDate.trim()) {
      newErrors.dueDate = "Due Date is required";
    }

    const descriptionHtml = editorRef.current?.innerHTML || "";
    const descriptionText = editorRef.current?.innerText?.trim() || "";
    if (!descriptionText) {
      newErrors.description = "Description is required";
    }

    // If there are errors, display them and don't submit
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const assignmentData = {
      title: formData.title,
      description: descriptionHtml,
      createdDate: formData.createdDate,
      dueDate: formData.dueDate,
      attachedFiles: attachedFiles,
    };

    // Call the onSubmit callback if provided
    if (onSubmit) {
      onSubmit(assignmentData);
    }

    // Here you'd call your backend; for now we just log
    console.log("Form Submitted:", assignmentData);

    // Only show success popup and auto-close for new assignments (create mode)
    // For edit mode, just close the modal directly
    if (editingAssignment) {
      // Edit mode: close directly without success popup
      onClose();
    } else {
      // Create mode: show success popup then close
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 3000);
    }
  };

  // Cancel flow
  const handleCancelClick = () => {
    setShowCancelConfirm(true);
  };

  const confirmCancel = () => {
    setShowCancelConfirm(false);
    onClose();
  };

  const cancelCancelConfirm = () => {
    setShowCancelConfirm(false);
  };

  // Remove attached file
  const handleRemoveFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Download or view file
  const handleViewFile = (file: File) => {
    const fileURL = URL.createObjectURL(file);
    window.open(fileURL, '_blank');
  };

  // Hook up toggle UI when selection changes (optional): keep active state in sync with selection
  // This is a lightweight approach: on selection change, query document.queryCommandState for bold/italic/underline/list
  useEffect(() => {
    const handler = () => {
      try {
        const bold = document.queryCommandState("bold");
        const italic = document.queryCommandState("italic");
        const underline = document.queryCommandState("underline");
        const bullet = document.queryCommandState("insertUnorderedList");
        setActiveIcons((prev) => ({
          ...prev,
          bold,
          italic,
          underline,
          bullet,
        }));
      } catch {
        // ignore if not supported
      }
    };
    document.addEventListener("selectionchange", handler);
    return () => document.removeEventListener("selectionchange", handler);
  }, []);

  if (!open) return null;

  return (
    <div style={styles.backdrop} onClick={onClose}>
      <div
        className="create-assignment-modal"
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <h2 style={styles.headerTitle}>
            {editingAssignment ? "Edit Assignment" : "Create Assignment"}
          </h2>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          {/* ROW 1 */}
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

            {/* Batch Code as disabled input (auto-filled from data.ts) */}
            <div style={styles.field}>
              <label style={styles.label}>Batch Code</label>
              <input
                type="text"
                value={formData.batch}
                disabled
                style={styles.input}
              />
            </div>
          </div>

          {/* ROW 2 */}
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Created Date</label>
              <input
                type="text"
                value={formData.createdDate}
                disabled
                style={styles.input}
              />
            </div>

            {/* Due Date with hidden native date input */}
            <div style={{ ...styles.field, position: "relative" }}>
              <label style={styles.label}>Due Date</label>

              {/* Visible readonly field */}
              <input
                type="text"
                placeholder="dd/mm/yyyy"
                style={{
                  ...styles.input,
                  paddingRight: "40px",
                  cursor: "pointer",
                  ...(errors.dueDate ? styles.inputError : {}),
                }}
                value={formData.dueDate}
                readOnly
                onClick={() => dateInputRef.current?.showPicker?.()}
              />

              {/* Calendar icon */}
              <img
                src={CalendarIcon as unknown as string}
                onClick={() => dateInputRef.current?.showPicker?.()}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "38px",
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                }}
              />

              {/* Hidden native date picker */}
              <input
                type="date"
                ref={dateInputRef as any}
                style={{
                  position: "absolute",
                  opacity: 0,
                  pointerEvents: "none",
                  width: "0px",
                  height: "0px",
                }}
                min={toInputDateFormat(formData.createdDate)}
                onChange={(e) => {
                  const [yyyy, mm, dd] = e.target.value.split("-");
                  setFormData({ ...formData, dueDate: `${dd}/${mm}/${yyyy}` });
                  if (errors.dueDate) setErrors({ ...errors, dueDate: undefined });
                }}
              />

              {errors.dueDate && (
                <div style={styles.errorText}>{errors.dueDate}</div>
              )}
            </div>
          </div>

          {/* TITLE */}
          <div style={styles.field}>
            <label style={styles.label}>Title</label>
            <input
              type="text"
              placeholder="Title"
              style={{
                ...styles.input,
                ...(errors.title ? styles.inputError : {}),
              }}
              value={formData.title}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: undefined });
              }}
            />
            {errors.title && <div style={styles.errorText}>{errors.title}</div>}
          </div>

          {/* DESCRIPTION */}
          <div style={styles.field}>
            <label style={styles.label}>Description</label>

            <div
              style={{
                border: errors.description ? "1px solid #dc2626" : "1px solid #d3d6e0",
                borderRadius: "8px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* CONTENT EDITABLE AREA */}
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={(e) => {
                    const el = e.currentTarget;
                    if (el.innerHTML === "") el.innerHTML = "<br />";
                    if (errors.description) setErrors({ ...errors, description: undefined });
                  }}
                  style={{
                    minHeight: "180px",
                    padding: "12px",
                    fontSize: "14px",
                    outline: "none",
                  }}
                  data-placeholder="Enter the text or Upload the file/s."
                />
              {/* ICON BAR AT BOTTOM (FIGMA STYLE) */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "12px 14px",
                  borderTop: "1px solid #d3d6e0",
                  background: "#ffffff",
                  alignItems: "center",
                }}
              >
                {/* Hidden file input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />

                {/* Attach */}
                <div
                  onClick={handleAttachClick}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: "transparent",
                  }}
                  title="Attach file"
                >
                  <img src={AttachIcon} width="16" height="16" alt="attach" />
                </div>

                {/* Bold */}
                <div
                  onClick={() => applyFormat("bold")}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: activeIcons.bold ? HIGHLIGHT_BG : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Bold"
                >
                  <img src={BoldIcon} width="9.32" height="13.25" alt="bold" />
                </div>

                {/* Italic */}
                <div
                  onClick={() => applyFormat("italic")}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: activeIcons.italic ? HIGHLIGHT_BG : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Italic"
                >
                  <img src={ItalicIcon} width="12.39" height="13.25" alt="italic" />
                </div>

                {/* Underline */}
                <div
                  onClick={() => applyFormat("underline")}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: activeIcons.underline ? HIGHLIGHT_BG : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  title="Underline"
                >
                  <img src={UnderlineIcon} width="13.31" height="16.71" alt="underline" />
                </div>

                {/* Align (cycles left/center/right). Option B uses same highlight color */}
                <div
                  onClick={handleAlignClick}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: activeIcons.align ? HIGHLIGHT_BG : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    // VISUAL INDICATOR OF ALIGNMENT
                    borderLeft: alignState === "left" ? "3px solid #001F5B" : "3px solid transparent",
                    borderRight: alignState === "right" ? "3px solid #001F5B" : "3px solid transparent",
                    borderBottom: alignState === "center" ? "3px solid #001F5B" : "3px solid transparent",

                    transition: "0.25s ease",
                  }}
                  title={`Align: ${alignState}`}
                >
                  <img src={AlignIcon} width="17" height="17" alt="align" />
                </div>


                {/* Bullet / Pointwise */}
                <div
                  onClick={handleBulletClick}
                  style={{
                    cursor: "pointer",
                    padding: 6,
                    borderRadius: 6,
                    background: activeIcons.bullet ? HIGHLIGHT_BG : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img src={BulletIcon} width="17" height="13" />
                </div>
              </div>
            </div>
            {errors.description && (
              <div style={styles.errorText}>{errors.description}</div>
            )}
          </div>

          {/* ATTACHED FILES SECTION */}
          {attachedFiles.length > 0 && (
            <div style={{
              ...styles.field,
              border: "1px solid #d3d6e0",
              borderRadius: "8px",
              padding: "12px",
              background: "#f9fafb",
            }}>
              <label style={styles.label}>Attached Files ({attachedFiles.length})</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {attachedFiles.map((file, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 12px",
                      background: "#ffffff",
                      borderRadius: "6px",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#1f2937",
                        wordBreak: "break-word",
                      }}>
                        {file.name}
                      </div>
                      <div style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        marginTop: "4px",
                      }}>
                        {(file.size / 1024).toFixed(2)} KB
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", marginLeft: "12px" }}>
                      <button
                        type="button"
                        onClick={() => handleViewFile(file)}
                        style={{
                          padding: "6px 12px",
                          fontSize: "12px",
                          backgroundColor: "#001f5b",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontFamily: "inherit",
                          whiteSpace: "nowrap",
                        }}
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(index)}
                        style={{
                          padding: "6px 12px",
                          fontSize: "12px",
                          backgroundColor: "#fee2e2",
                          color: "#dc2626",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontFamily: "inherit",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div style={styles.actions}>
            <button
              type="button"
              onClick={handleCancelClick}
              style={{ ...styles.btn, ...styles.btnOutline }}
            >
              Cancel
            </button>

            <button type="submit" style={{ ...styles.btn, ...styles.btnPrimary }}>
              Save
            </button>
          </div>
        </form>

        {/* Cancel Confirmation Modal */}
        {showCancelConfirm && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3000,
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                cancelCancelConfirm();
              }
            }}
          >
            <div
              style={{
                background: "#ffffff",
                borderRadius: "12px",
                padding: "32px",
                maxWidth: "400px",
                width: "90%",
                boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
                fontFamily: "'Mada', sans-serif",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#000000",
                  margin: "0 0 12px 0",
                }}
              >
                Cancel Assignment Creation
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#6b7280",
                  margin: "0 0 24px 0",
                  lineHeight: "1.5",
                }}
              >
                Are you sure you want to cancel the creation of assignment? All unsaved
                changes will be lost.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={cancelCancelConfirm}
                  style={{
                    padding: "10px 24px",
                    border: "1px solid #001f5b",
                    background: "#ffffff",
                    borderRadius: "6px",
                    fontSize: "14px",
                    height: "40px",
                    fontWeight: "500",
                    cursor: "pointer",
                    fontFamily: "'Mada', sans-serif",
                    color: "#001f5b",
                    transition: "all 0.2s",
                  }}
                >
                  No
                </button>
                <button
                  onClick={confirmCancel}
                  style={{
                    padding: "10px 24px",
                    border: "none",
                    background: "#001f5b",
                    borderRadius: "6px",
                    fontSize: "14px",
                    height: "40px",
                    fontWeight: "500",
                    cursor: "pointer",
                    fontFamily: "'Mada', sans-serif",
                    color: "#ffffff",
                    transition: "all 0.2s",
                  }}
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Overlay (stays 3s then modal closes) */}
        {showSuccess && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.35)",
              backdropFilter: "blur(2px)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 2000,
            }}
          >
            <div
              style={{
                background: "white",
                padding: "24px 32px",
                borderRadius: "12px",
                fontFamily: "Mada, sans-serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#031D4F",
                boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
              }}
            >
              Assignment created successfully!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateAssignmentModal;
