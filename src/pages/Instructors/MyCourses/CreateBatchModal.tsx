import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import InviteStudentsToBatchModal from "./InviteStudentsToBatchModal";

interface Batch {
  batchCode: string;
  batchName: string;
  sessionDate: string;
  time: string;
  status: string;
  students: number;
  sessionLink: string;
}

interface CreateBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (batchData: any) => void;
  initialData?: Batch | null;
  isEditMode?: boolean;
  courseId?: string;
}

const CreateBatchModal: React.FC<CreateBatchModalProps> = ({ isOpen, onClose, onSubmit, initialData, isEditMode = false, courseId }) => {
  const [batchCode, setBatchCode] = useState("");
  const [batchName, setBatchName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [sessionDate, setSessionDate] = useState("");
  const [sessionTime, setSessionTime] = useState("");
  const [status, setStatus] = useState("Status");
  const [sessionLink, setSessionLink] = useState("");
  const [batchLink, setBatchLink] = useState("");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [, setShowStartDatePicker] = useState(false);
  const [showSessionDatePicker, setShowSessionDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [createdBatchId, setCreatedBatchId] = useState<string | null>(null);

  const statusOptions = ["Yet to Start", "In-progress", "Completed"];
  
  useEffect(() => {
    if (isEditMode && initialData) {
      setBatchCode(initialData.batchCode);
      setBatchName(initialData.batchName);
      setSessionDate(initialData.sessionDate);
      setSessionTime(initialData.time);
      setStatus(initialData.status);
      setSessionLink(initialData.sessionLink);
    } else {
      setBatchCode("");
      setBatchName("");
      setSessionDate("");
      setSessionTime("");
      setStatus("Status");
      setSessionLink("");
      setBatchLink("");
    }
    
    const today = new Date();
    const d = String(today.getDate()).padStart(2, "0");
    const m = String(today.getMonth() + 1).padStart(2, "0");
    const y = today.getFullYear();
    setStartDate(`${d}/${m}/${y}`);
  }, [isOpen, initialData, isEditMode]);

  const handleSubmit = () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Replace with API call when ready
      // const batchData = {
      //   batchCode,
      //   batchName,
      //   startDate,
      //   sessionDate,
      //   time: sessionTime,
      //   status,
      //   sessionLink,
      //   batchLink,
      //   courseId,
      // };
      // const response = await fetch("https://enquiry-node.vercel.app/api/batches/create", ...);

      console.log("Batch data:", {
        batchCode,
        batchName,
        startDate,
        sessionDate,
        sessionTime,
        status,
        sessionLink,
        batchLink,
        courseId,
      });
      
      // Generate a temporary batch ID for now
      const tempBatchId = `batch_${Date.now()}`;
      setCreatedBatchId(tempBatchId);
      setShowInviteModal(true);
    } catch (err) {
      console.error("Error:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleInviteStudentsComplete = (selectedStudents: any) => {
    // Call the original onSubmit with batch data
    const batchData = {
      batchCode,
      batchName,
      startDate,
      sessionDate,
      time: sessionTime,
      status,
      sessionLink,
      batchLink,
      courseId,
      _id: createdBatchId,
      students: selectedStudents.length,
    };
    
    onSubmit(batchData);
    onClose();
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const d = String(date.getDate()).padStart(2, "0");
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  };

  const handleDateSelect = (day: number, dateType: "start" | "session") => {
    const formattedDate = formatDate(day);
    if (dateType === "start") {
      setStartDate(formattedDate);
      setShowStartDatePicker(false);
    } else {
      setSessionDate(formattedDate);
      setShowSessionDatePicker(false);
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const renderCalendar = (dateType: "start" | "session") => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-empty-day"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(
        <button
          key={day}
          className="calendar-day"
          onClick={() => handleDateSelect(day, dateType)}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          font-family: 'Mada', sans-serif;
          padding: 16px;
        }

        .modal-content {
          background: white;
          border-radius: 12px;
          width: 100%;
          max-width: 580px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .modal-header {
          padding: 24px 20px 20px 20px;
          border-bottom: 1px solid #e5e7eb;
          position: relative;
          text-align: center;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 600;
          color: #031D4F;
          margin: 0;
          font-family: 'Mada', sans-serif;
          padding-right: 32px;
        }

        .close-button {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: color 0.2s;
        }

        .close-button:hover {
          color: #000000;
        }

        .modal-body {
          padding: 24px 20px;
        }

        .error-message {
          background-color: #fee2e2;
          border: 1px solid #fca5a5;
          color: #dc2626;
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 14px;
          margin-bottom: 16px;
          font-family: 'Mada', sans-serif;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group-full {
          grid-column: 1 / -1;
        }

        .form-label {
          font-size: 14px;
          font-weight: 500;
          color: #0f172a;
          font-family: 'Mada', sans-serif;
        }

        .form-input {
          padding: 12px;
          padding-right: 42px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Mada', sans-serif;
          color: #374151;
          background-color: #f9fafb;
          transition: all 0.2s;
          width: 100%;
        }

        .form-input:focus {
          outline: none;
          border-color: #1e3a8a;
          background-color: #ffffff;
        }

        .form-input::placeholder {
          color: #9ca3af;
        }

        .input-wrapper {
          position: relative;
          width: 100%;
        }

        .calendar-icon {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          background: none;
          border: none;
          padding: 0;
          z-index: 5;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .calendar-icon svg {
          width: 18px;
          height: 18px;
          stroke: #6B7280;
        }

        .calendar-icon:hover {
          background-color: #f3f4f6;
        }

        .date-picker-popup {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          margin-top: 8px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          z-index: 20;
          padding: 16px;
          width: 100%;
          max-width: 320px;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .calendar-month-year {
          font-weight: 600;
          color: #031D4F;
          font-size: 14px;
        }

        .calendar-nav-button {
          background: none;
          border: 1px solid #e5e7eb;
          width: 30px;
          height: 30px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: all 0.2s;
        }

        .calendar-nav-button:hover {
          background-color: #f3f4f6;
          border-color: #1e3a8a;
          color: #1e3a8a;
        }

        .calendar-weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
          margin-bottom: 8px;
        }

        .calendar-weekday {
          text-align: center;
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          padding: 8px 0;
        }

        .calendar-days {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }

        .calendar-empty-day {
          height: 36px;
        }

        .calendar-day {
          height: 36px;
          border: 1px solid #e5e7eb;
          border-radius: 4px;
          background: white;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s;
          font-family: 'Mada', sans-serif;
          color: #374151;
        }

        .calendar-day:hover {
          background-color: #f3f4f6;
          border-color: #1e3a8a;
          color: #1e3a8a;
          font-weight: 600;
        }

        .select-wrapper {
          position: relative;
        }

        .form-select {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Mada', sans-serif;
          color: #6b7280;
          background-color: #f9fafb;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .form-select:hover {
          border-color: #d1d5db;
        }

        .dropdown-arrow {
          color: #6b7280;
          pointer-events: none;
        }

        .status-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          margin-top: 4px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          z-index: 10;
          max-height: 200px;
          overflow-y: auto;
        }

        .status-option {
          padding: 12px 16px;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
          transition: background-color 0.2s;
          font-family: 'Mada', sans-serif;
        }

        .status-option:hover {
          background-color: #f3f4f6;
        }

        .status-option.selected {
          background-color: #e0e7ff;
          color: #1e3a8a;
          font-weight: 600;
        }

        .modal-footer {
          padding: 20px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 0px;
          border-radius: 32px;
          font-size: 16px;
          font-weight: 500;
          font-family: 'Mada', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          min-width: 120px;
          height: 40px;
          flex: 1;
          max-width: 200px;
        }

        .btn-cancel {
          background-color: #ffffff;
          color: #031D4F;
          border: 2px solid #031D4F;
        }

        .btn-cancel:hover {
          background-color: #f9fafb;
        }

        .btn-create {
          background-color: #031D4F;
          color: #ffffff;
          border: 2px solid #031D4F;
        }

        .btn-create:hover {
          background-color: #031D4F;
          border-color: #031D4F;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Tablet and larger screens */
        @media (min-width: 640px) {
          .modal-header {
            padding: 32px 32px 24px 32px;
          }

          .modal-title {
            font-size: 24px;
            padding-right: 0;
          }

          .close-button {
            right: 32px;
          }

          .modal-body {
            padding: 32px;
          }

          .form-grid {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }

          .modal-footer {
            padding: 24px 32px;
            gap: 16px;
          }

          .btn {
            font-size: 18px;
            min-width: 133px;
            flex: 0;
          }

          .date-picker-popup {
            left: 20%;
            transform: translateX(-20%);
          }
        }

        /* Mobile adjustments */
        @media (max-width: 639px) {
          .modal-overlay {
            padding: 12px;
            align-items: flex-start;
            padding-top: 40px;
          }

          .modal-content {
            max-width: 95%;
            max-height: calc(100vh - 80px);
            border-radius: 12px;
          }

          .modal-header {
            padding: 16px 16px 12px 16px;
          }

          .modal-title {
            font-size: 18px;
            font-weight: 600;
            padding-right: 32px;
          }

          .close-button {
            right: 16px;
          }

          .modal-body {
            padding: 16px;
          }

          .form-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 16px;
          }

          .form-label {
            font-size: 13px;
          }

          .form-input {
            padding: 10px;
            font-size: 13px;
          }

          .form-select {
            padding: 10px 12px;
            font-size: 13px;
          }

          .modal-footer {
            padding: 16px;
            gap: 8px;
            flex-direction: column;
          }

          .btn {
            min-width: 100%;
            max-width: 100%;
            height: 36px;
            font-size: 14px;
            padding: 8px 16px;
          }

          .date-picker-popup {
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            max-width: calc(100vw - 32px);
            width: 90vw;
          }
        }

        /* Small mobile screens */
        @media (max-width: 400px) {
          .modal-title {
            font-size: 18px;
          }

          .form-label {
            font-size: 13px;
          }

          .form-input {
            font-size: 13px;
            padding: 10px;
            padding-right: 38px;
          }

          .btn {
            font-size: 15px;
            min-width: 100px;
          }
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 className="modal-title">{isEditMode ? "Edit Batch" : "Create Batch"}</h2>
            <button className="close-button" onClick={onClose}>
              <X width="24" height="24" />
            </button>
          </div>

          <div className="modal-body">
            {error && <div className="error-message">{error}</div>}
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Batch Code :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchCode}
                  onChange={(e) => setBatchCode(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Start Date :</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="dd/mm/yyyy"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    readOnly
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Batch Name :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Status :</label>
                <div className="select-wrapper">
                  <div
                    className="form-select"
                    onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  >
                    <span>{status}</span>
                    <svg
                      className="dropdown-arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                  {showStatusDropdown && (
                    <div className="status-dropdown">
                      {statusOptions.map((option) => (
                        <div
                          key={option}
                          className={`status-option ${option === status ? "selected" : ""}`}
                          onClick={() => {
                            setStatus(option);
                            setShowStatusDropdown(false);
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Session Date :</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="dd/mm/yyyy"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    readOnly
                  />
                  <button
                    className="calendar-icon"
                    onClick={() => setShowSessionDatePicker(!showSessionDatePicker)}
                    type="button"
                  >
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B7280"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </button>
                  {showSessionDatePicker && (
                    <div className="date-picker-popup">
                      <div className="calendar-header">
                        <button className="calendar-nav-button" onClick={handlePrevMonth}>←</button>
                        <div className="calendar-month-year">
                          {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                        </div>
                        <button className="calendar-nav-button" onClick={handleNextMonth}>→</button>
                      </div>
                      <div className="calendar-weekdays">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                          <div key={day} className="calendar-weekday">
                            {day}
                          </div>
                        ))}
                      </div>
                      <div className="calendar-days">
                        {renderCalendar("session")}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Session Time :</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="00:00 AM/PM"
                  value={sessionTime}
                  onChange={(e) => setSessionTime(e.target.value)}
                />
              </div>

              <div className="form-group form-group-full">
                <label className="form-label">Session Link :</label>
                <input
                  type="text"
                  className="form-input"
                  value={sessionLink}
                  onChange={(e) => setSessionLink(e.target.value)}
                />
              </div>

              {/* <div className="form-group form-group-full">
                <label className="form-label">Batch Link :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchLink}
                  onChange={(e) => setBatchLink(e.target.value)}
                />
              </div> */}
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-cancel" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button className="btn btn-create" onClick={handleSubmit} disabled={loading}>
              {loading ? "Creating..." : isEditMode ? "Save" : "Next"}
            </button>
          </div>
        </div>
      </div>
      
      {/* Invite Students Modal */}
      <InviteStudentsToBatchModal
        isOpen={showInviteModal}
        onClose={() => {
          setShowInviteModal(false);
          onClose();
        }}
        onSendRequest={handleInviteStudentsComplete}
        batchId={createdBatchId || undefined}
        courseId={courseId}
      />
    </>
  );
};

export default CreateBatchModal;