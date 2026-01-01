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
  onBack,
}) => {
  const reviewData = [
    {
      slNo: 1,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text",
    },
    {
      slNo: 2,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text",
    },
    {
      slNo: 3,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text",
    },
    {
      slNo: 4,
      submittedBy: "Name",
      assignment: "Name",
      submittedOn: "dd/mm/yyyy",
      reviewDate: "dd/mm/yyyy",
      comments: "Text",
    },
  ];

  return (
    <div>
      <style>{`
        .assignment-review-container {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
        }

        /* Assignment Details Section */
        .assignment-details-container {
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
          padding: 24px;
        }

        .assignment-details-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 16px 0;
          gap: 24px;
        }

        .assignment-detail-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .assignment-detail-field-left {
          flex: 1;
          min-width: 0;
        }

        .assignment-detail-fields-right {
          display: flex;
          align-items: flex-start;
          gap: 24px;
          justify-content: flex-end;
        }

        .assignment-detail-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 600;
          text-decoration: underline;
          margin: 0;
          text-transform: capitalize;
        }
        
        .assignment-detail-label {
          font-size: 16px;
        }

        .assignment-detail-value {
          font-size: 14px;
          color: #000000;
          font-weight: 500;
          margin: 0;
          text-align: center;
        }

        /* Review Section */
        .review-container {
          width: 100%;
          background: #ffffff;
          padding: 0;
          overflow: hidden;
          margin-top: 24px;
        }

        .review-section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 24px;
          border-bottom: 1px solid #e5e7eb;
          background: #ffffff;
        }

        .review-back-icon {
          cursor: pointer;
          font-size: 18px;
          color: #1e3a8a;
          font-weight: 600;
          background: none;
          border: none;
          padding: 0;
          font-family: 'Mada', sans-serif;
        }

        .review-back-icon:hover {
          color: #1e40af;
        }

        .review-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0;
          color: #000000;
        }

        .review-table-wrapper {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .review-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 800px;
        }

        .review-table thead {
          background: #f9fafb;
        }

        .review-table th {
          padding: 16px 24px;
          font-size: 13px;
          font-weight: 600;
          color: #000000;
          text-align: center;
          border-bottom: 1px solid #e5e7eb;
          white-space: nowrap;
        }

        .review-table td {
          padding: 16px 24px;
          font-size: 14px;
          color: #374151;
          border-bottom: 1px solid #e5e7eb;
          text-align: center;
        }

        .review-table tbody tr:hover {
          background: #f9fafb;
        }

        .review-table tbody tr:last-child td {
          border-bottom: none;
        }

        /* Tablet Styles */
        @media (max-width: 1024px) {
          .assignment-details-container {
            padding: 20px;
          }

          .assignment-details-row {
            gap: 20px;
          }

          .assignment-detail-fields-right {
            gap: 20px;
          }

          .review-table {
            min-width: 700px;
          }

          .review-table th,
          .review-table td {
            padding: 14px 16px;
            font-size: 13px;
          }
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .assignment-review-container {
            border-radius: 8px;
          }

          .assignment-details-container {
            padding: 16px;
          }

          .assignment-details-row {
            flex-direction: row;
            justify-content: space-between;
            gap: 16px;
            padding: 12px 0;
          }

          .assignment-detail-field-left {
            flex: 1;
            min-width: 0;
          }

          .assignment-detail-fields-right {
            width: auto;
            gap: 16px;
            flex: 0;
          }

          .assignment-detail-label {
            font-size: 14px;
          }

          .assignment-detail-value {
            font-size: 13px;
          }

          .review-container {
            margin-top: 16px;
          }

          .review-section-header {
            padding: 16px;
          }

          .review-back-icon {
            font-size: 16px;
          }

          .review-title {
            font-size: 14px;
          }

          .review-table {
            min-width: 650px;
          }

          .review-table th,
          .review-table td {
            padding: 12px 16px;
            font-size: 12px;
          }
        }

        /* Small Mobile Styles */
        @media (max-width: 480px) {
          .assignment-details-container {
            padding: 12px;
          }

          .assignment-details-row {
            flex-direction: row;
            gap: 12px;
          }

          .assignment-detail-fields-right {
            gap: 12px;
            flex-wrap: wrap;
            justify-content: flex-end;
          }

          .assignment-detail-label {
            font-size: 13px;
          }

          .assignment-detail-value {
            font-size: 12px;
          }

          .review-section-header {
            padding: 12px;
          }

          .review-back-icon {
            font-size: 14px;
          }

          .review-title {
            font-size: 13px;
          }

          .review-table {
            min-width: 600px;
          }

          .review-table th {
            padding: 10px 12px;
            font-size: 11px;
          }

          .review-table td {
            padding: 10px 12px;
            font-size: 11px;
          }
        }

        /* Extra Small Mobile */
        @media (max-width: 360px) {
          .assignment-details-container {
            padding: 10px;
          }

          .assignment-details-row {
            gap: 10px;
          }

          .assignment-detail-fields-right {
            gap: 10px;
          }

          .assignment-detail-label {
            font-size: 12px;
          }

          .assignment-detail-value {
            font-size: 11px;
          }

          .review-table {
            min-width: 550px;
          }

          .review-table th,
          .review-table td {
            padding: 8px 10px;
            font-size: 10px;
          }
        }
      `}</style>

      <div className="assignment-review-container">
        {/* Assignment Details */}
        <div className="assignment-details-container">
          <div className="assignment-details-row">
            <div className="assignment-detail-field assignment-detail-field-left">
              <p className="assignment-detail-label">Assignment</p>
            </div>
            <div className="assignment-detail-fields-right">
              <div className="assignment-detail-field">
                <p className="assignment-detail-label">Created Date</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Table */}
      <div className="review-container">
        <div className="review-section-header">
          <button className="review-back-icon" onClick={onBack}>←</button>
          <h3 className="review-title">Review</h3>
        </div>

        <div className="review-table-wrapper">
          <table className="review-table">
            <thead>
              <tr>
                <th>Sl No.</th>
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
  );
};

export default AssignmentReview;