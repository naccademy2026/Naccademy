import React, { useState, useEffect } from "react";
import { mockFeedbackData } from "../../../data/data";

interface MockFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { comments: string; score?: number }) => void;
  interviewId?: string | number;
  isFeedback?: boolean;
}

const AddCommentModal: React.FC<MockFeedbackModalProps> = ({
  isOpen,
  onClose,
  onSave,
  interviewId,
  isFeedback = false,
}) => {
  const [comments, setComments] = useState("");
  const [score, setScore] = useState(0);
  const [isEditMode, setIsEditMode] = useState(false);
  const [existingFeedback, setExistingFeedback] = useState<{ comments: string; score: number } | null>(null);

  useEffect(() => {
    if (isOpen && isFeedback && interviewId) {
      const feedback = mockFeedbackData[interviewId];
      if (feedback) {
        setExistingFeedback(feedback);
        setComments(feedback.comments);
        setScore(feedback.score);
        setIsEditMode(false);
      }
    } else if (isOpen && !isFeedback) {
      setExistingFeedback(null);
      setComments("");
      setScore(0);
      setIsEditMode(true);
    }
  }, [isOpen, interviewId, isFeedback]);

  const handleSave = () => {
    if (isFeedback) {
      onSave({ comments, score });
    } else {
      onSave({ comments });
    }
    // Reset form
    setComments("");
    setScore(0);
    setIsEditMode(false);
  };

  const handleClose = () => {
    setComments("");
    setScore(0);
    setIsEditMode(false);
    onClose();
  };

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: "543px",
          height: "auto",
          background: "white",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* TITLE */}
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          {isFeedback ? "Feedback" : "Add Comment"}
        </h2>

        {/* LABEL WITH EDIT ICON */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "6px",
          }}
        >
          <label
            style={{
              fontWeight: 600,
              fontSize: "18px",
            }}
          >
            {isFeedback ? "Comments" : "Comment"}
          </label>
          {isFeedback && existingFeedback && !isEditMode && (
            <button
              onClick={handleEditClick}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Edit feedback"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6b7280" }}
              >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
          )}
        </div>

        {/* TEXTAREA */}
        <textarea
          rows={5}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Enter your comment here..."
          disabled={!isEditMode && isFeedback && !!existingFeedback}
          style={{
            width: "100%",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            padding: "12px",
            fontSize: "18px",
            outline: "none",
            resize: "none",
            marginBottom: "20px",
            backgroundColor:
              !isEditMode && isFeedback && existingFeedback
                ? "#f9fafb"
                : "white",
            cursor:
              !isEditMode && isFeedback && existingFeedback
                ? "default"
                : "text",
          }}
        />

        {/* SCORE FIELD (only for feedback) */}
        {isFeedback && (
          <div
            style={{
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <label
              style={{
                fontWeight: 600,
                fontSize: "18px",
              }}
            >
              Score
            </label>
            <input
              type="number"
              min="0"
              max="10"
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              disabled={!isEditMode && !!existingFeedback}
              style={{
                width: "60px",
                padding: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                fontSize: "18px",
                outline: "none",
                backgroundColor: !isEditMode && existingFeedback ? "#f9fafb" : "white",
                cursor: !isEditMode && existingFeedback ? "default" : "text",
              }}
            />
            <span style={{ fontSize: "14px", color: "#6b7280" }}>/10</span>
          </div>
        )}

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          {/* CANCEL BUTTON */}
          <button
            onClick={handleClose}
            style={{
              width: "133px",
              height: "40px",
              borderRadius: "999px",
              border: "2px solid #0b1e55",
              background: "white",
              color: "#0b1e55",
              fontWeight: 600,
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          {/* ADD/SAVE BUTTON */}
          {isEditMode || !existingFeedback ? (
            <button
              onClick={handleSave}
              style={{
                width: "133px",
                height: "40px",
                borderRadius: "999px",
                background: "#0b1e55",
                color: "white",
                fontWeight: 600,
                fontSize: "18px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {isFeedback ? "Save" : "Add"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default AddCommentModal;
