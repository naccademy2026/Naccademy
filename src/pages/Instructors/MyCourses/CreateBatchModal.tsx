import React, { useState } from "react";
import { X } from "lucide-react";

interface CreateBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (batchData: any) => void;
}

const CreateBatchModal: React.FC<CreateBatchModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [batchCode, setBatchCode] = useState("NQA-202511-01-JAVA");
  const [batchName, setBatchName] = useState("NQA-20251125-JAVA");
  const [createdDate, setCreatedDate] = useState("");
  const [sessionDate, setSessionDate] = useState("");
  const [sessionTime, setSessionTime] = useState("00:00 AM/PM");
  const [status, setStatus] = useState("Status");
  const [sessionLink, setSessionLink] = useState("https://meet.google.com/xyz-abcd-efg");
  const [batchLink, setBatchLink] = useState("https://chat.whatsapp.com/nAcademy-LearningHub-Invite");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showCreatedDatePicker, setShowCreatedDatePicker] = useState(false);
  const [showSessionDatePicker, setShowSessionDatePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const statusOptions = ["Yet to Start", "In-progress", "Completed"];

  const handleSubmit = () => {
    const batchData = {
      batchCode,
      batchName,
      createdDate,
      sessionDate,
      sessionTime,
      status,
      sessionLink,
      batchLink,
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

  const handleDateSelect = (day: number, dateType: "created" | "session") => {
    const formattedDate = formatDate(day);
    if (dateType === "created") {
      setCreatedDate(formattedDate);
      setShowCreatedDatePicker(false);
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

  const renderCalendar = (dateType: "created" | "session") => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-empty-day"></div>);
    }

    // Days of month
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
        }

        .modal-content {
          background: white;
          border-radius: 12px;
          width: 580px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .modal-header {
          padding: 32px 32px 24px 32px;
          border-bottom: 1px solid #e5e7eb;
          position: relative;
          text-align: center;
        }

        .modal-title {
          font-size: 24px;
          font-weight: 600;
          color: #031D4F;
          margin: 0;
          font-family: 'Mada', sans-serif;
        }

        .close-button {
          position: absolute;
          right: 32px;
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
          padding: 32px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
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
          padding: 12px 16px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Mada', sans-serif;
          color: #374151;
          background-color: #f9fafb;
          transition: all 0.2s;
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
        }

        .calendar-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 40px;
          height: 40px;
          background-color: #1e3a8a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s;
          border: none;
          padding: 0;
        }

        .calendar-icon:hover {
          background-color: #1e40af;
        }

        .date-picker-popup {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          margin-top: 8px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          z-index: 20;
          padding: 16px;
          width: 320px;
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
          padding: 24px 32px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          justify-content: center;
          gap: 16px;
        }

        .btn {
          padding: 12px 50px;
          border-radius: 32px;
          font-size: 16px;
          font-weight: 500;
          font-family: 'Mada', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          min-width: 140px;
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
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 className="modal-title">Create Batch</h2>
            <button className="close-button" onClick={onClose}>
              <X width="24" height="24" />
            </button>
          </div>

          <div className="modal-body">
            <div className="form-grid">
              {/* Batch Code */}
              <div className="form-group">
                <label className="form-label">Batch Code :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchCode}
                  onChange={(e) => setBatchCode(e.target.value)}
                />
              </div>

              {/* Created Date */}
              <div className="form-group">
                <label className="form-label">Created Date :</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="dd/mm/yyyy"
                    value={createdDate}
                    onChange={(e) => setCreatedDate(e.target.value)}
                    readOnly
                  />
                  <button 
                    className="calendar-icon"
                    onClick={() => setShowCreatedDatePicker(!showCreatedDatePicker)}
                    type="button"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </button>
                  {showCreatedDatePicker && (
                    <div className="date-picker-popup">
                      <div className="calendar-header">
                        <button className="calendar-nav-button" onClick={handlePrevMonth}>
                          ←
                        </button>
                        <div className="calendar-month-year">
                          {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                        </div>
                        <button className="calendar-nav-button" onClick={handleNextMonth}>
                          →
                        </button>
                      </div>
                      <div className="calendar-weekdays">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                          <div key={day} className="calendar-weekday">
                            {day}
                          </div>
                        ))}
                      </div>
                      <div className="calendar-days">
                        {renderCalendar("created")}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Batch Name */}
              <div className="form-group">
                <label className="form-label">Batch Name :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                />
              </div>

              {/* Status */}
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

              {/* Session Date */}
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
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </button>
                  {showSessionDatePicker && (
                    <div className="date-picker-popup">
                      <div className="calendar-header">
                        <button className="calendar-nav-button" onClick={handlePrevMonth}>
                          ←
                        </button>
                        <div className="calendar-month-year">
                          {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                        </div>
                        <button className="calendar-nav-button" onClick={handleNextMonth}>
                          →
                        </button>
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

              {/* Session Time */}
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

              {/* Session Link */}
              <div className="form-group form-group-full">
                <label className="form-label">Session Link :</label>
                <input
                  type="text"
                  className="form-input"
                  value={sessionLink}
                  onChange={(e) => setSessionLink(e.target.value)}
                />
              </div>

              {/* Batch Link */}
              <div className="form-group form-group-full">
                <label className="form-label">Batch Link :</label>
                <input
                  type="text"
                  className="form-input"
                  value={batchLink}
                  onChange={(e) => setBatchLink(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-create" onClick={handleSubmit}>
              Create
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateBatchModal;
