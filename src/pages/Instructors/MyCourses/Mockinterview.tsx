import React, { useState } from "react";
import { Plus, MoreVertical } from "lucide-react";
import ScheduleInterview from "./ScheduleInterview";
import AddCommentModal from "./AddComment";
import Feedbackicon from "../../../assets/icons/state_Feedbackicon.svg";
import VideoIcon from "../../../assets/icons/state_Videoicon.svg";
import Peopleicons from "../../../assets/icons/state_Peopleicons.svg";
import { completedInterviews, scheduledInterviews, stats } from "../../../data/data";

interface MockInterviewsProps {
  batchName?: string;
  batchCode?: string;
  sessionDate?: string;
}

const MockInterviews: React.FC<MockInterviewsProps> = () => {
  const [activeTab, setActiveTab] = useState<"Scheduled" | "Completed">("Scheduled");
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | number | null>(null);
  const [editInterview, setEditInterview] = useState<any>(null);
  const [editInterviewType, setEditInterviewType] = useState<"Scheduled" | "Completed" | null>(null);
  const [openFeedbackModal, setOpenFeedbackModal] = useState(false);
  const [feedbackInterviewId, setFeedbackInterviewId] = useState<string | number | null>(null);

  const handleMenuToggle = (id: string | number) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleEdit = (id: any) => {
    const scheduledData = scheduledInterviews.find((item) => item.id === id);
    const completedData = completedInterviews.find((item) => item.id === id);
    
    if (scheduledData) {
      setEditInterview(scheduledData);
      setEditInterviewType("Scheduled");
    } else if (completedData) {
      setEditInterview(completedData);
      setEditInterviewType("Completed");
    }
    
    setShowScheduleModal(true);
    setOpenMenuId(null);
  };

  const handleCancel = (id: any) => {
    console.log("Interview canceled:", id);
    setOpenMenuId(null);
  };

  const handleDelete = (id: any) => {
    console.log("Interview deleted:", id);
    setOpenMenuId(null);
  };

  const handleScheduleSubmit = (data: any) => {
    console.log("Interview Scheduled/Edited:", data);
    setShowScheduleModal(false);
    setEditInterview(null);
    setEditInterviewType(null);
  };

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        :root {
          --card-bg: #ffffff;
          --muted: #6b7280;
          --border: #e5e7eb;
          --divider: #D9D9D9;
          --accent: #1e3a8a;
        }

        .mock-interviews-section {
          font-family: 'Mada', sans-serif;
          padding: 24px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Header container */
        .header-card {
          width: 981px;
          height: 100px;
          background: var(--card-bg);
          border-radius: 8px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          margin-bottom: 20px;
        }

        .header-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .header-title {
          font-size: 18px;
          font-weight: 600;
          color: #000;
          margin: 0;
        }

        .header-sub {
          font-size: 13px;
          color: var(--muted);
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .current-date-badge {
          padding: 8px 14px;
          background-color: #fff;
          border: 1px solid var(--border);
          border-radius: 6px;
          font-size: 13px;
          color: #374151;
          font-weight: 500;
        }

        .add-button {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          border: 1px solid var(--border);
          cursor: pointer;
        }

        .stats-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: 6px;
          margin-bottom: 28px;
          margin-right: -50px;
          margin-left: -50px;
        }

        .stats-container {
          display: flex;
          gap: 110px;
          align-items: center;
          width: 981px;
          justify-content: flex-center;
          margin-bottom: 18px;
        }

        .stat-card {
          width: 280px;
          height: 120px;
          background: var(--card-bg);
          border-radius: 10px;
          box-shadow: 0px 4px 10px rgba(0,0,0,0.07);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          border: 1px solid var(--border);
        }

        .stat-label {
          font-size: 14px;
          color: var(--muted);
          font-weight: 500;
          text-align: center;
          margin-bottom: 6px;
        }

        .stat-value {
          font-size: 22px;
          font-weight: 700;
          color: #001F5B;
        }

        .interviews-area {
          width: 981px;
        }

        .interviews-tabs {
          display: flex;
          gap: 0;
          margin-bottom: 18px;
          border-bottom: 2px solid var(--border);
        }

        .interview-tab {
          flex: 1;
          padding: 12px;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          margin-bottom: -2px;
          font-size: 14px;
          font-weight: 600;
          color: var(--muted);
          cursor: pointer;
          text-align: center;
        }

        .interview-tab.active {
          color: #000;
          border-bottom-color: var(--accent);
        }

        .interview-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .interview-card {
          background-color: var(--card-bg);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 16px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.15s;
          position: relative;
        }

        .interview-card:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.04);
        }

        .interview-left {
          display: flex;
          gap: 20px;
          align-items: center;
          flex: 1;
        }

        .interview-date-block {
          min-width: 110px;
        }

        .interview-date {
          font-size: 14px;
          font-weight: 600;
          color: #000;
          margin-bottom: 4px;
        }

        .interview-time {
          font-size: 13px;
          color: var(--muted);
        }

        .card-divider {
          width: 1.3px;
          height: 80px;
          background: var(--divider);
        }

        .interview-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .interview-with {
          font-size: 14px;
          color: #000;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .interview-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--muted);
          font-size: 13px;
        }

        .interview-mode {
          font-size: 13px;
          color: var(--muted);
        }

        .people-wrapper {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border-radius: 0;
          padding: 0;
          border: none;
          box-shadow: none;
          cursor: pointer;
          color: #1e3a8a;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s, text-decoration 0.2s;
        }

        .people-wrapper:hover {
          color: #1e40af;
          text-decoration: underline;
        }

        .people-icon {
          width: 16px;
          height: 16px;
          opacity: 0.85;
        }

        .people-count {
          font-size: 13px;
          font-weight: 500;
          color: inherit;
        }

        .people-wrapper img {
          width: 14px;
          height: 14px;
        }

        .link-button {
          background: none;
          border: none;
          cursor: pointer;
          color: #1e3a8a;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding: 0;
          transition: color 0.2s, text-decoration 0.2s;
          margin-left: 8px;
        }

        .link-button:hover {
          color: #1e40af;
          text-decoration: underline;
        }

        .interview-actions {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-left: 12px;
        }

        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--muted);
          transition: all 0.15s;
          border-radius: 6px;
        }

        .action-icon-btn:hover {
          background: #F3F4F6;
          color: #000;
        }

        .more-menu {
          position: absolute;
          right: 12px;
          top: 44px;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 8px;
          z-index: 40;
          width: 160px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          padding: 6px 0;
        }

        .more-menu-item {
          padding: 10px 14px;
          cursor: pointer;
          font-size: 14px;
          color: #111827;
        }

        .comments-title {
          margin-bottom: 12px;
        }

        .more-menu-item:hover {
          background: #F3F4F6;
        }

        .status-badge {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .status-attended { background: #dcfce7; color: #166534; }
        .status-not-attended { background: #fee2e2; color: #991b1b; }

        .comments-section {
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px solid var(--border);
          width: 981px;
        }

        .add-comment-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          background: none;
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          color: var(--muted);
        }

        /* Tablet Styles - 768px to 1024px */
        @media (max-width: 1100px) {
          .mock-interviews-section {
            padding: 20px 16px;
          }

          .header-card {
            width: 100%;
            max-width: 100%;
            height: auto;
            min-height: 80px;
            padding: 16px;
          }

          .header-title {
            font-size: 16px;
          }

          .current-date-badge {
            font-size: 12px;
            padding: 6px 12px;
          }

          .add-button {
            width: 36px;
            height: 36px;
          }

          .stats-wrapper {
            margin: 0;
            padding: 0 16px;
          }

          .stats-container {
            width: 100%;
            gap: 20px;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 16px;
          }

          .stat-card {
            width: calc(50% - 10px);
            min-width: 200px;
            height: 100px;
          }

          .stat-label {
            font-size: 13px;
          }

          .stat-value {
            font-size: 20px;
          }

          .interviews-area {
            width: 100%;
            padding: 0 16px;
          }

          .interview-card {
            padding: 14px 16px;
          }

          .interview-date {
            font-size: 13px;
          }

          .interview-time {
            font-size: 12px;
          }

          .interview-with {
            font-size: 13px;
          }

          .card-divider {
            height: 70px;
          }

          .comments-section {
            width: 100%;
            padding: 18px 16px 0;
          }
        }

        /* Mobile Styles - Up to 768px */
        @media (max-width: 768px) {
          .mock-interviews-section {
            padding: 16px 12px;
          }

          .header-card {
            height: auto;
            min-height: 70px;
            padding: 12px;
            margin-bottom: 16px;
            flex-direction: row;
          }

          .header-title {
            font-size: 14px;
            font-weight: 600;
          }

          .header-sub {
            font-size: 11px;
          }

          .header-right {
            gap: 8px;
          }

          .current-date-badge {
            font-size: 11px;
            padding: 5px 10px;
          }

          .add-button {
            width: 32px;
            height: 32px;
          }

          .stats-wrapper {
            padding: 0 12px;
            margin-bottom: 20px;
            width: 100%;
            overflow: hidden;
          }

          .stats-container {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            width: 100%;
            margin-bottom: 12px;
            max-width: 100%;
          }

          .stat-card {
            width: 100%;
            height: 85px;
            min-width: 0;
          }

          .stat-card:nth-child(3) {
            grid-column: 1 / -1;
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            justify-self: center;
          }

          .stat-label {
            font-size: 12px;
            margin-bottom: 4px;
          }

          .stat-value {
            font-size: 18px;
          }

          .interviews-area {
            padding: 0 12px;
          }

          .interview-tab {
            font-size: 13px;
            padding: 10px;
          }

          .interview-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 12px;
            gap: 12px;
          }

          .interview-left {
            width: 100%;
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }

          .interview-date-block {
            min-width: auto;
            width: 100%;
          }

          .interview-date {
            font-size: 13px;
            margin-bottom: 2px;
          }

          .interview-time {
            font-size: 11px;
          }

          .card-divider {
            display: none;
          }

          .interview-details {
            width: 100%;
            gap: 8px;
          }

          .interview-with {
            font-size: 13px;
            margin-bottom: 6px;
          }

          .interview-mode {
            font-size: 12px;
          }

          .people-wrapper {
            width: 45px;
            padding: 3px 8px;
          }

          .people-icon {
            width: 14px;
            height: 14px;
          }

          .people-wrapper span {
            font-size: 12px;
          }

          .interview-actions {
            width: 100%;
            justify-content: flex-end;
            margin-left: 0;
            gap: 8px;
          }

          .action-icon-btn {
            padding: 5px;
          }

          .action-icon-btn img {
            width: 16px !important;
            height: 16px !important;
          }

          .status-badge {
            font-size: 11px;
            padding: 5px 10px;
          }

          .more-menu {
            width: 140px;
            right: 8px;
            top: 40px;
          }

          .more-menu-item {
            font-size: 13px;
            padding: 8px 12px;
          }

          .comments-section {
            padding: 16px 12px 0;
            margin-top: 16px;
          }

          .comments-title {
            font-size: 14px;
            margin-bottom: 10px;
          }

          .add-comment-btn {
            font-size: 13px;
            padding: 8px 12px;
            gap: 6px;
          }

          .add-comment-btn svg {
            width: 14px;
            height: 14px;
          }
        }

        /* Extra Small Mobile - Up to 480px */
        @media (max-width: 480px) {
          .mock-interviews-section {
            padding: 12px 8px;
          }

          .header-card {
            padding: 10px;
            min-height: 60px;
          }

          .header-title {
            font-size: 13px;
          }

          .current-date-badge {
            font-size: 10px;
            padding: 4px 8px;
          }

          .add-button {
            width: 28px;
            height: 28px;
          }

          .add-button svg {
            width: 16px;
            height: 16px;
          }

          .stats-wrapper {
            padding: 0 8px;
          }

          .stat-card {
            height: 75px;
          }

          .stat-label {
            font-size: 11px;
          }

          .stat-value {
            font-size: 16px;
          }

          .interviews-area {
            padding: 0 8px;
          }

          .interview-tab {
            font-size: 12px;
            padding: 8px;
          }

          .interview-card {
            padding: 10px;
          }

          .interview-date {
            font-size: 12px;
          }

          .interview-time {
            font-size: 10px;
          }

          .interview-with {
            font-size: 12px;
          }

          .interview-mode {
            font-size: 11px;
          }

          .people-wrapper {
            width: 40px;
            padding: 2px 6px;
          }

          .people-wrapper span {
            font-size: 11px;
          }

          .status-badge {
            font-size: 10px;
            padding: 4px 8px;
          }

          .comments-section {
            padding: 12px 8px 0;
          }

          .comments-title {
            font-size: 13px;
          }

          .add-comment-btn {
            font-size: 12px;
            padding: 7px 10px;
          }
        }
      `}</style>

      <div className="mock-interviews-section">
        {/* Stats cards */}
        <div className="stats-wrapper">
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-label">Total Interviews Scheduled</div>
              <div className="stat-value">{stats.scheduled}</div>
            </div>

            <div className="stat-card">
              <div className="stat-label">Total Interviews Taken</div>
              <div className="stat-value">{stats.taken}</div>
            </div>

            <div className="stat-card">
              <div className="stat-label">Total Interviews Not Taken</div>
              <div className="stat-value">{stats.notTaken}</div>
            </div>
          </div>
        </div>

        <div className="header-card" role="region" aria-label="mock interview header">
          <div className="header-left">
            <h3 className="header-title">
              {activeTab === "Scheduled" ? "Schedule Interview" : "Mock Interview"}
            </h3>
            <div className="header-sub">{/* optional subtitle if needed */}</div>
          </div>

          <div className="header-right">
            <div className="current-date-badge">Current Date</div>
            {activeTab === "Scheduled" && (
              <button
                className="add-button"
                title="Add interview"
                onClick={() => {
                  setEditInterview(null);
                  setShowScheduleModal(true);
                }}
              >
                <Plus size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Interviews area */}
        <div className="interviews-area">
          <div className="interviews-tabs" role="tablist">
            <button
              className={`interview-tab ${activeTab === "Scheduled" ? "active" : ""}`}
              onClick={() => setActiveTab("Scheduled")}
              role="tab"
              aria-selected={activeTab === "Scheduled"}
            >
              Scheduled
            </button>

            <button
              className={`interview-tab ${activeTab === "Completed" ? "active" : ""}`}
              onClick={() => setActiveTab("Completed")}
              role="tab"
              aria-selected={activeTab === "Completed"}
            >
              Completed
            </button>
          </div>

          <div className="interview-list">
            {/* Scheduled Interviews */}
            {activeTab === "Scheduled" &&
              scheduledInterviews.map((interview) => (
                <div className="interview-card" key={interview.id}>
                  <div className="interview-left">
                    <div className="interview-date-block">
                      <div className="interview-date">{interview.date}</div>
                      <div className="interview-time">{interview.time}</div>
                    </div>

                    <div className="card-divider" />

                    <div className="interview-details">
                      <div className="interview-with">Interview with {interview.interviewee}</div>

                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div className="people-wrapper">
                          <img src={Peopleicons} className="people-icon" alt="People" />
                          <span>{interview.peopleCount || 0}</span>
                        </div>
                      </div>

                      <div className="interview-mode">Mode: {interview.mode}</div>
                    </div>
                  </div>

                  <div className="interview-actions" aria-hidden>
                    <button
                      className="action-icon-btn"
                      title="Video call"
                      onClick={() => console.log("Start video call", interview.id)}
                    >
                      <img src={VideoIcon} alt="video" width={18} height={14} />
                    </button>

                    <button
                      className="action-icon-btn"
                      title="More options"
                      onClick={() => handleMenuToggle(interview.id)}
                      aria-haspopup="true"
                      aria-expanded={openMenuId === interview.id}
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenuId === interview.id && (
                      <div className="more-menu" role="menu">
                        <div className="more-menu-item" onClick={() => handleEdit(interview.id)}>
                          Edit
                        </div>
                        <div className="more-menu-item" onClick={() => handleCancel(interview.id)}>
                          Cancel
                        </div>
                        <div className="more-menu-item" onClick={() => handleDelete(interview.id)}>
                          Delete
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

            {/* Completed Interviews */}
            {activeTab === "Completed" &&
              completedInterviews.map((interview) => (
                <div className="interview-card" key={interview.id}>
                  <div className="interview-left">
                    <div className="interview-date-block">
                      <div className="interview-date">{interview.date}</div>
                      <div className="interview-time">{interview.time}</div>
                    </div>

                    <div className="card-divider" />

                    <div className="interview-details">
                      <div className="interview-with">Interview with {interview.interviewee}</div>

                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div className="people-wrapper">
                          <img src={Peopleicons} className="people-icon" alt="People" />
                          <span>{interview.peopleCount || 0}</span>
                        </div>
                        <button
                          className="link-button"
                          title="Join Google Meet"
                          onClick={() => window.open(interview.link || 'https://meet.google.com', '_blank')}
                        >
                          Link
                        </button>
                      </div>

                      <div className="interview-mode">Mode: {interview.mode}</div>
                    </div>
                  </div>

                  <div className="interview-actions" aria-hidden>
                    <span
                      className={`status-badge ${
                        interview.status === "Attended" ? "status-attended" : "status-not-attended"
                      }`}
                    >
                      {interview.status}
                    </span>

                    <button
                      className="action-icon-btn"
                      title="Video call"
                      onClick={() => console.log("Start video call", interview.id)}
                    >
                      <img src={VideoIcon} alt="video" width={18} height={14} />
                    </button>

                    <div
                      className="action-icon-btn"
                      onClick={() => {
                        setFeedbackInterviewId(interview.id);
                        setOpenFeedbackModal(true);
                      }}
                      role="button"
                      aria-label="Open feedback"
                      style={{ display: "inline-flex", cursor: "pointer" }}
                    >
                      <img src={Feedbackicon} alt="feedback" width={20} height={20} />
                    </div>

                    <button
                      className="action-icon-btn"
                      title="More options"
                      onClick={() => handleMenuToggle(interview.id)}
                      aria-haspopup="true"
                      aria-expanded={openMenuId === interview.id}
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenuId === interview.id && (
                      <div className="more-menu" role="menu">
                        <div className="more-menu-item" onClick={() => handleEdit(interview.id)}>
                          Edit
                        </div>
                        <div className="more-menu-item" onClick={() => handleCancel(interview.id)}>
                          Cancel
                        </div>
                        <div className="more-menu-item" onClick={() => handleDelete(interview.id)}>
                          Delete
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Comments */}
        <div className="comments-section">
          <h3 className="comments-title">
            <b>Class Comments</b>
          </h3>

          <button
            className="add-comment-btn"
            onClick={() => {
              setFeedbackInterviewId(null);
              setOpenFeedbackModal(true);
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="9" x2="15" y2="9"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg>
            <strong>Add comment</strong>
          </button>

          <AddCommentModal
            isOpen={openFeedbackModal}
            onClose={() => setOpenFeedbackModal(false)}
            interviewId={feedbackInterviewId || undefined}
            isFeedback={feedbackInterviewId !== null}
            onSave={(data) => {
              console.log("Saved feedback for interview:", feedbackInterviewId, data);
              setOpenFeedbackModal(false);
              setFeedbackInterviewId(null);
            }}
          />
        </div>

        {/* Schedule Interview Modal */}
        {showScheduleModal && (
          <ScheduleInterview
            onClose={() => {
              setShowScheduleModal(false);
              setEditInterview(null);
              setEditInterviewType(null);
            }}
            onSubmit={handleScheduleSubmit}
            editInterview={editInterview}
            editInterviewType={editInterviewType}
          />
        )}
      </div>
    </div>
  );
};

export default MockInterviews;
