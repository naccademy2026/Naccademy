import React, { useState } from "react";

interface MockFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { comments: string; score: number }) => void;
}

const AddCommentModal: React.FC<MockFeedbackModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  if (!isOpen) return null;

  const [comments, setComments] = useState(
    "Clear communication and good confidence.\nNeeds slight improvement in structuring responses."
  );
  const [score, setScore] = useState(8);

  const handleSave = () => {
    onSave({ comments, score });
  };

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
          height: "376px",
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
            fontSize: "20px",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          Feedback
        </h2>

        {/* LABEL */}
        <label
          style={{
            fontWeight: 600,
            fontSize: "14px",
            marginBottom: "6px",
          }}
        >
          Comments
        </label>

        {/* TEXTAREA */}
        <textarea
          rows={4}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          style={{
            flexGrow: 1,
            width: "100%",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            padding: "12px",
            fontSize: "14px",
            outline: "none",
            resize: "none",
          }}
        />

        {/* SCORE */}
        <div
          style={{
            marginTop: "12px",
            marginBottom: "12px",
            fontWeight: 500,
            fontSize: "14px",
          }}
        >
          Score:&nbsp;
          <input
            type="number"
            min="0"
            max="10"
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            style={{
              width: "50px",
              border: "none",
              borderBottom: "1px solid #1e3a8a",
              outline: "none",
              fontSize: "16px",
              fontWeight: 600,
              textAlign: "center",
              marginRight: "4px",
            }}
          />
          /10
        </div>

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            marginTop: "8px",
          }}
        >
          {/* CANCEL BUTTON (Outlined Blue) */}
          <button
            onClick={onClose}
            style={{
              width: "133px",
              height: "40px",
              borderRadius: "999px",
              border: "2px solid #0b1e55",
              background: "white",
              color: "#0b1e55",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          {/* SAVE BUTTON (Filled Blue) */}
          <button
            onClick={handleSave}
            style={{
              width: "133px",
              height: "40px",
              borderRadius: "999px",
              background: "#0b1e55",
              color: "white",
              fontWeight: 600,
              fontSize: "14px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCommentModal;
