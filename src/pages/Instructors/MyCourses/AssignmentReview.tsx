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
        }

        .assignment-detail-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .assignment-detail-field:first-child {
          flex: 1;
        }

        .assignment-detail-fields-right {
          display: flex;
          gap: 80px;
        }

        .assignment-detail-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 600;
          text-decoration: underline;
          margin: 0;
          text-transform: capitalize;
        }
        .assignment-detail-label{
          font-size: 16px;}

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

        .review-table {
          width: 100%;
          border-collapse: collapse;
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
      `}</style>

      <div className="assignment-review-container">
        {/* Assignment Details */}
        <div className="assignment-details-container">
          <div className="assignment-details-row">
            <div className="assignment-detail-field">
              <p className="assignment-detail-label">Assignment</p>

            </div>
            <div className="assignment-detail-fields-right">
              <div className="assignment-detail-field">
                <p className="assignment-detail-label">Created Date</p>
              </div>
              <div className="assignment-detail-field">
                <p className="assignment-detail-label">Due Date</p>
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
  );
};

export default AssignmentReview;
