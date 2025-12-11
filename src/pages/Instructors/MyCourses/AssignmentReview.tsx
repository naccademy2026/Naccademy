import React from "react";

interface Course {
  id: string | number;
  courseCode: string;
  title: string;
  date: string;
  image: string;
}

interface Batch {
  batchCode: string;
  batchName: string;
  sessionDate: string;
  time: string;
  status: string;
  students: number;
  sessionLink: string;
}

interface AssignmentReviewProps {
  assignmentId: number;
  course: Course;
  batch: Batch;
  onBack: () => void;
}

const AssignmentReview: React.FC<AssignmentReviewProps> = ({ 
  assignmentId, 
  course, 
  batch, 
  onBack 
}) => {
  // Sample data - replace with actual data
  const reviewData = [
    {
      slNo: 1,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text"
    },
    {
      slNo: 2,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text"
    },
    {
      slNo: 3,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text"
    },
    {
      slNo: 4,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text"
    }
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .assignment-review-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin-left: 0;
        }

        .review-back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #1e3a8a;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          margin-bottom: 24px;
          background: none;
          border: none;
          padding: 0;
          transition: color 0.2s;
          font-family: 'Mada', sans-serif;
        }

        .review-back-button:hover {
          color: #1e40af;
        }

        .review-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 32px;
          color: white;
          width: 762px;
          height: 175px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          margin-bottom: 24px;
          background-image: url('https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=300&fit=crop');
          background-size: cover;
          background-position: center;
          background-blend-mode: overlay;
        }

        .review-header-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .review-header-left {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .review-course-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
        }

        .review-batch-name {
          font-size: 32px;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
        }

        .review-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .review-status-section {
          text-align: right;
        }

        .review-status-label {
          font-size: 11px;
          opacity: 0.75;
          font-weight: 500;
          margin: 0 0 4px 0;
        }

        .review-status-value {
          font-size: 13px;
          font-weight: 600;
          margin: 0;
        }

        .review-avatars {
          display: flex;
          gap: -10px;
          justify-content: flex-end;
        }

        .review-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid rgba(255, 255, 255, 0.3);
          object-fit: cover;
          margin-left: -10px;
        }

        .review-avatar:first-child {
          margin-left: 0;
        }

        .review-show-all {
          font-size: 12px;
          color: white;
          text-decoration: none;
          cursor: pointer;
          opacity: 0.95;
          transition: opacity 0.2s;
          font-weight: 500;
        }

        .review-show-all:hover {
          opacity: 1;
        }

        .review-session-date {
          font-size: 13px;
          font-weight: 600;
          color: white;
          text-align: right;
        }

        .review-header-bottom {
          display: flex;
          gap: 100px;
        }

        .review-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .review-meta-label {
          font-size: 11px;
          opacity: 0.75;
          font-weight: 500;
        }

        .review-meta-value {
          font-size: 13px;
          font-weight: 600;
        }

        .review-content-container {
          width: 762px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px 0;
          overflow: hidden;
        }

        .review-section-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 24px 20px 24px;
          border-bottom: 1px solid #e5e7eb;
        }

        .review-back-icon {
          cursor: pointer;
          color: #1e3a8a;
          font-size: 18px;
          font-weight: 600;
        }

        .review-section-title {
          font-size: 16px;
          font-weight: 600;
          color: #000000;
          margin: 0;
        }

        .review-table-wrapper {
          overflow-x: auto;
        }

        .review-table {
          width: 100%;
          border-collapse: collapse;
        }

        .review-table thead {
          background-color: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
        }

        .review-table th {
          padding: 16px 24px;
          text-align: left;
          font-size: 14px;
          font-weight: 600;
          color: #000000;
          font-family: 'Mada', sans-serif;
        }

        .review-table td {
          padding: 16px 24px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
          color: #374151;
          font-family: 'Mada', sans-serif;
        }

        .review-table tbody tr:hover {
          background-color: #f9fafb;
        }

        .review-table tbody tr:last-child td {
          border-bottom: none;
        }
      `}</style>

      <div className="assignment-review-wrapper">
        <button className="review-back-button" onClick={onBack}>
          ← nAcademy
        </button>

        {/* Header Card */}
        <div className="review-header-card">
          <div className="review-header-top">
            <div className="review-header-left">
              <p className="review-course-label">JAVA</p>
              <h1 className="review-batch-name">Batch Name</h1>
            </div>

            <div className="review-header-right">
              <div className="review-status-section">
                <p className="review-status-label">Status</p>
                <p className="review-status-value">{batch.status}</p>
              </div>
              <div className="review-avatars">
                <img src="https://i.pravatar.cc/150?img=1" alt="avatar" className="review-avatar" />
                <img src="https://i.pravatar.cc/150?img=2" alt="avatar" className="review-avatar" />
                <img src="https://i.pravatar.cc/150?img=3" alt="avatar" className="review-avatar" />
              </div>
              <a className="review-show-all">Show all people</a>
              <div className="review-session-date">
                Session Date : dd/mm/yyyy
              </div>
            </div>
          </div>

          <div className="review-header-bottom">
            <div className="review-meta-item">
              <span className="review-meta-label">Batch Name</span>
              <span className="review-meta-value">Batch Code</span>
            </div>
            <div className="review-meta-item">
              <span className="review-meta-label">Batch Code</span>
              <span className="review-meta-value">Batch Code</span>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="review-content-container">
          <div style={{ 
            padding: "0 24px 16px 24px", 
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            gap: "24px"
          }}>
            <button style={{
              background: "none",
              border: "none",
              padding: "12px 0",
              fontSize: "15px",
              fontWeight: "500",
              color: "#000000",
              cursor: "pointer",
              fontFamily: "'Mada', sans-serif",
              position: "relative",
              borderBottom: "2px solid #1e3a8a",
              marginBottom: "-1px"
            }}>
              Assignments
            </button>
            <button style={{
              background: "none",
              border: "none",
              padding: "12px 0",
              fontSize: "15px",
              fontWeight: "500",
              color: "#6b7280",
              cursor: "pointer",
              fontFamily: "'Mada', sans-serif"
            }}>
              Mock Interviews
            </button>
            <button style={{
              background: "none",
              border: "none",
              padding: "12px 0",
              fontSize: "15px",
              fontWeight: "500",
              color: "#6b7280",
              cursor: "pointer",
              fontFamily: "'Mada', sans-serif"
            }}>
              Materials
            </button>
            <button style={{
              background: "none",
              border: "none",
              padding: "12px 0",
              fontSize: "15px",
              fontWeight: "500",
              color: "#6b7280",
              cursor: "pointer",
              fontFamily: "'Mada', sans-serif"
            }}>
              Feedback
            </button>
          </div>

          {/* Assignment Header */}
          <div style={{ padding: "20px 24px" }}>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginBottom: "16px"
            }}>
              <div>
                <div style={{ 
                  fontSize: "12px", 
                  color: "#6b7280", 
                  fontWeight: "500",
                  textTransform: "uppercase",
                  marginBottom: "4px"
                }}>
                  Assignment
                </div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "#000000", 
                  fontWeight: "600" 
                }}>
                  Name
                </div>
              </div>
              <div>
                <div style={{ 
                  fontSize: "12px", 
                  color: "#6b7280", 
                  fontWeight: "500",
                  textTransform: "uppercase",
                  marginBottom: "4px"
                }}>
                  Created Date
                </div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "#000000", 
                  fontWeight: "600" 
                }}>
                  dd/mm/yyyy
                </div>
              </div>
              <div>
                <div style={{ 
                  fontSize: "12px", 
                  color: "#6b7280", 
                  fontWeight: "500",
                  textTransform: "uppercase",
                  marginBottom: "4px"
                }}>
                  Due Date
                </div>
                <div style={{ 
                  fontSize: "14px", 
                  color: "#000000", 
                  fontWeight: "600" 
                }}>
                  dd/mm/yyyy
                </div>
              </div>
            </div>
          </div>

          {/* Review Section */}
          <div className="review-section-header">
            <span className="review-back-icon">←</span>
            <h3 className="review-section-title">Review</h3>
          </div>

          {/* Table */}
          <div className="review-table-wrapper">
            <table className="review-table">
              <thead>
                <tr>
                  <th>SI No.</th>
                  <th>Submitted by</th>
                  <th>Assignment</th>
                  <th>Submitted on</th>
                  <th>Review Date</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {reviewData.map((row) => (
                  <tr key={row.slNo}>
                    <td>{row.slNo}</td>
                    <td>{row.submittedBy}</td>
                    <td>{row.assignment}</td>
                    <td>{row.submittedOn}</td>
                    <td>{row.reviewDate}</td>
                    <td>{row.comments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentReview;