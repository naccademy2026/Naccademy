import React, { useState } from "react";
import { Plus, Copy, Video, MoreVertical } from "lucide-react";
import ScheduleInterview from "./ScheduleInterview";
import AddCommentModal from "./AddComment";

interface MockInterviewsProps {
  batchName?: string;
  batchCode?: string;
  sessionDate?: string;
}

const MockInterviews: React.FC<MockInterviewsProps> = () => {
  const [activeTab, setActiveTab] = useState<"Scheduled" | "Completed">("Completed");
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Sample data for scheduled interviews
  const scheduledInterviews = [
    {
      id: 1,
      date: "1 Dec, 2025",
      time: "11 AM",
      interviewee: "Anil",
      rating: 2,
      mode: "Online",
      link: "https://meet.google.com/abc-defg-hij"
    },
    {
      id: 2,
      date: "5 Dec, 2025",
      time: "2 PM",
      interviewee: "Anil",
      rating: 3,
      mode: "Online",
      link: "https://meet.google.com/abc-defg-hij"
    }
  ];

  const completedInterviews = [
    {
      id: 1,
      date: "1 Dec, 2025",
      time: "10 AM",
      interviewee: "Anil",
      rating: 2,
      mode: "Online",
      link: "https://meet.google.com/abc-defg-hij",
      status: "Attended"
    },
    {
      id: 2,
      date: "5 Dec, 2025",
      time: "2 PM",
      interviewee: "Anil",
      rating: 3,
      mode: "Online",
      link: "https://meet.google.com/abc-defg-hij",
      status: "Not-Attended"
    }
  ];

  const stats = {
    scheduled: 12,
    taken: 10,
    notTaken: 2
  };
  const [openFeedbackModal, setOpenFeedbackModal] = useState(false);
  const handleScheduleSubmit = (data: any) => {
    console.log("New interview scheduled:", data);
    // Add your logic here to save the interview
  };

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .mock-interviews-section {
          font-family: 'Mada', sans-serif;
        }

        .stats-container {
          display: flex;
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          flex: 1;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }

        .stat-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #000000;
        }

        .schedule-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .schedule-title {
          font-size: 18px;
          font-weight: 600;
          color: #000000;
          margin: 0;
        }

        .mock-interview-title {
          font-size: 16px;
          font-weight: 600;
          color: #000000;
          margin: 0;
        }

        .schedule-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .current-date-badge {
          padding: 8px 16px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          font-size: 13px;
          color: #374151;
          font-weight: 500;
        }

        .add-button {
          width: 32px;
          height: 32px;
          border: none;
          background-color: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: #000000;
        }

        .add-button:hover {
          background-color: #f3f4f6;
        }

        .interviews-tabs {
          display: flex;
          gap: 0;
          margin-bottom: 24px;
          border-bottom: 2px solid #e5e7eb;
        }

        .interview-tab {
          flex: 1;
          padding: 12px;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          margin-bottom: -2px;
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          font-family: 'Mada', sans-serif;
          transition: all 0.2s;
          text-align: center;
        }

        .interview-tab.active {
          color: #000000;
          border-bottom-color: #1e3a8a;
        }

        .interview-card {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 16px 20px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.2s;
        }

        .interview-card:hover {
          border-color: #d1d5db;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .interview-left {
          display: flex;
          gap: 24px;
          align-items: center;
          flex: 1;
        }

        .interview-date-block {
          min-width: 100px;
        }

        .interview-date {
          font-size: 14px;
          font-weight: 600;
          color: #000000;
          margin-bottom: 4px;
        }

        .interview-time {
          font-size: 13px;
          color: #6b7280;
        }

        .interview-details {
          flex: 1;
        }

        .interview-with {
          font-size: 14px;
          color: #000000;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .interview-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .star-rating {
          display: flex;
          gap: 2px;
        }

        .star {
          color: #fbbf24;
          font-size: 14px;
        }

        .star.empty {
          color: #e5e7eb;
        }

        .interview-link {
          font-size: 12px;
          color: #1e3a8a;
          text-decoration: none;
          max-width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          display: inline-block;
        }

        .interview-mode {
          font-size: 12px;
          color: #6b7280;
        }

        .interview-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .status-badge {
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
        }

        .status-attended {
          background-color: #dcfce7;
          color: #166534;
        }

        .status-not-attended {
          background-color: #fee2e2;
          color: #991b1b;
        }

        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: all 0.2s;
          border-radius: 4px;
        }

        .action-icon-btn:hover {
          background-color: #f3f4f6;
          color: #000000;
        }

        .avatar-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 16px;
          flex-shrink: 0;
        }

        .comments-section {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
        }

        .comments-title {
          font-size: 16px;
          font-weight: 600;
          color: #000000;
          margin: 0 0 16px 0;
        }

        .add-comment-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: none;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          font-family: 'Mada', sans-serif;
          font-size: 14px;
          color: #6b7280;
          transition: all 0.2s;
        }

        .add-comment-btn:hover {
          border-color: #d1d5db;
          background-color: #f9fafb;
        }
      `}</style>

      <div className="mock-interviews-section">
        {/* Stats */}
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

        {/* Schedule Interview Header - Only show on Scheduled tab */}
        {activeTab === "Scheduled" && (
          <div className="schedule-header">
            <h2 className="schedule-title">Schedule Interview</h2>
            <div className="schedule-actions">
              <span className="current-date-badge">Current Date</span>
              <button className="add-button" onClick={() => setShowScheduleModal(true)}>
                <Plus width="20" height="20" />
              </button>
            </div>
          </div>
        )}

        {/* Mock Interview Title - Only show on Completed tab */}
        {activeTab === "Completed" && (
          <div className="schedule-header">
            <h2 className="mock-interview-title">Mock Interview</h2>
            <div className="schedule-actions">
              <span className="current-date-badge">Current Date</span>
            </div>
          </div>
        )}

        {/* Interview Tabs */}
        <div className="interviews-tabs">
          <button 
            className={`interview-tab ${activeTab === "Scheduled" ? "active" : ""}`}
            onClick={() => setActiveTab("Scheduled")}
          >
            Scheduled
          </button>
          <button 
            className={`interview-tab ${activeTab === "Completed" ? "active" : ""}`}
            onClick={() => setActiveTab("Completed")}
          >
            Completed
          </button>
        </div>

        {/* Scheduled Interviews */}
        {activeTab === "Scheduled" && (
          <>
            {scheduledInterviews.map((interview) => (
              <div key={interview.id} className="interview-card">
                <div className="interview-left">
                  <div className="interview-date-block">
                    <div className="interview-date">{interview.date}</div>
                    <div className="interview-time">{interview.time}</div>
                  </div>
                  <div className="interview-details">
                    <div className="interview-with">Interview with {interview.interviewee}</div>
                    <div className="interview-meta">
                      <div className="star-rating">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`star ${i < interview.rating ? "" : "empty"}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="interview-mode">Mode : {interview.mode}</span>
                    </div>
                  </div>
                </div>
                <div className="interview-actions">
                  <button className="action-icon-btn" title="Video call">
                    <Video width="18" height="18" />
                  </button>
                  <button className="action-icon-btn" title="More options">
                    <MoreVertical width="18" height="18" />
                  </button>
                  <div className="avatar-circle">W</div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* Completed Interviews */}
        {activeTab === "Completed" && (
          <>
            {completedInterviews.map((interview) => (
              <div key={interview.id} className="interview-card">
                <div className="interview-left">
                  <div className="interview-date-block">
                    <div className="interview-date">{interview.date}</div>
                    <div className="interview-time">{interview.time}</div>
                  </div>
                  <div className="interview-details">
                    <div className="interview-with">Interview with {interview.interviewee}</div>
                    <div className="interview-meta">
                      <div className="star-rating">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`star ${i < interview.rating ? "" : "empty"}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <a href={interview.link} className="interview-link" target="_blank" rel="noopener noreferrer">
                        {interview.link}
                      </a>
                      <span className="interview-mode">Mode : {interview.mode}</span>
                    </div>
                  </div>
                </div>
                <div className="interview-actions">
                  <span className={`status-badge ${interview.status === "Attended" ? "status-attended" : "status-not-attended"}`}>
                    {interview.status}
                  </span>
                  <button className="action-icon-btn" title="Copy">
                    <Copy width="18" height="18" />
                  </button>
                  <button className="action-icon-btn" title="Video call">
                    <Video width="18" height="18" />
                  </button>
                  <button className="action-icon-btn" title="More options">
                    <MoreVertical width="18" height="18" />
                  </button>
                  <div 
                    className="avatar-circle" 
                    style={{ 
                      background: interview.status === "Attended" 
                        ? 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' 
                        : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)'
                    }}
                  >
                    W
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* Class Comments Section */}
        <div className="comments-section">
          <h3 className="comments-title">Class Comments</h3>
          <button 
            className="add-comment-btn"
            onClick={() => setOpenFeedbackModal(true)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="9" x2="15" y2="9"></line>
              <line x1="9" y1="15" x2="15" y2="15"></line>
            </svg><b>
            Add comment</b>
          </button>

          <AddCommentModal 
            isOpen={openFeedbackModal}
            onClose={() => setOpenFeedbackModal(false)}
            onSave={(data) => {
                console.log("Saved feedback:", data);
                setOpenFeedbackModal(false);
            }}
        />
        </div>

        {/* Schedule Interview Modal */}
        {showScheduleModal && (
          <ScheduleInterview 
            onClose={() => setShowScheduleModal(false)}
            onSubmit={handleScheduleSubmit}
          />
        )}
      </div>
    </div>
  );
};

export default MockInterviews;