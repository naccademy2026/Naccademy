import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import CreateAssignmentModal from "./CreateAssignmentModal";
import AssignmentReview from "./AssignmentReview";
import MockInterviews from "./Mockinterview";
import Materials from "./Materials";
import FeedbackTab from "./FeedBack";

interface Batch {
  batchCode: string;
  batchName: string;
  sessionDate: string;
  time: string;
  status: string;
  students: number;
  sessionLink: string;
}

interface Course {
  id: string | number;
  courseCode: string;
  title: string;
  date: string;
  image: string;
  instructors?: Array<{ id: string; avatar: string }>;
}

interface Assignment {
  id: number;
  title: string;
  description: string;
  createdDate: string;
  dueDate: string;
  attachedFiles: File[];
}

const BatchDetailsPage: React.FC = () => {
  const { courseId, batchCode } = useParams<{ courseId: string; batchCode: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const batch = (location.state as any)?.batch as Batch;
  const course = (location.state as any)?.course as Course;

  const [activeTab, setActiveTab] = useState("Assignments");
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(null);
  const [openCreateAssignment, setOpenCreateAssignment] = useState(false);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedAssignmentDetail, setSelectedAssignmentDetail] = useState<Assignment | null>(null);
  const [editingAssignmentModal, setEditingAssignmentModal] = useState<Assignment | null>(null);
  const [viewMode, setViewMode] = useState<"assignments" | "review">("assignments");
  

  if (!batch || !course) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: "40px 20px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .course-details-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin: 0 auto;
        }

        .course-details-container {
          width: 100%;
          max-width: 1165px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin: 0 auto 24px;
          box-sizing: border-box;
        }

        .course-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 32px;
          margin: 0;
          color: white;
          width: 100%;
          min-height: 175px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .course-header-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=300&fit=crop');
          background-size: cover;
          background-position: center;
          background-blend-mode: overlay;
          z-index: 0;
        }

        .course-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 1;
          gap: 40px;
          width: 100%;
        }

        .course-header-left {
          display: flex;
          gap: 24px;
          flex: 1;
          align-items: flex-start;
          flex-direction: column;
        }

        .course-header-info {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          flex: 1;
          gap: 16px;
          width: 100%;
        }

        .course-header-title {
          font-size: 32px;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
        }

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          min-width: auto;
          justify-content: flex-start;
        }

        .instructors-avatars {
          display: flex;
          gap: 16px;
          justify-content: flex-end;
          align-items: center;
        }

        .avatar {
          width: 31.57px !important;
          height: 31.57px !important;
          border-radius: 50%;
          object-fit: cover;
        }

        .show-all-people {
          font-size: 12px;
          color: white;
          text-decoration: underline;
          cursor: pointer;
          opacity: 0.9;
          transition: opacity 0.2s;
          font-weight: 500;
          white-space: nowrap;
          margin-top: 8px;
          background: none;
          border: none;
          font-family: 'Mada', sans-serif;
        }

        .show-all-people:hover {
          opacity: 1;
        }

        .created-date-right {
          color: white !important;
          font-size: 13px;
          font-weight: 600;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #1e3a8a;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          margin-bottom: 24px;
          font-family: 'Mada', sans-serif;
          background: none;
          border: none;
          padding: 0;
          transition: color 0.2s;
        }

        .back-link:hover {
          color: #1e40af;
        }

        .batch-details-container {
          width: 100%;
          max-width: 1165px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        .tabs-section {
          display: flex;
          gap: 200px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 0;
          margin-bottom: 24px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .tab-button {
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 500;
          padding: 14px 0;
          cursor: pointer;
          color: #6b7280;
          position: relative;
          transition: all 0.2s;
          font-family: 'Mada', sans-serif;
          white-space: nowrap;
        }

        .tab-button.active {
          color: #000000;
          font-weight: 600;
        }

        .tab-button.active::after {
          content: "";
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: #1e3a8a;
        }

        .assignment-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0;
          border-bottom: 1px solid #e5e7eb;
          margin-bottom: 0;
          width: fit-content;
          min-width: 100%;
        }

        .assignment-scroll-wrapper {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          width: 100%;
        }

        .assignment-header-titles {
          display: grid;
          grid-template-columns: 100px 220px 200px 200px 120px;
          text-align: center;
          align-items: center;
          font-weight: 600;
          font-size: 14px;
          color: #000000;
          gap: 20px;
          min-width: 860px;
          padding: 16px;
          width: fit-content;
          min-width: 100%;
        }

        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-icon-btn:hover {
          background-color: #f3f4f6;
        }

        .assignment-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0;
          display: block;
          width: fit-content;
          min-width: 100%;
        }

        .assignment-table tbody {
          display: block;
          width: 100%;
        }

        .assignment-table tr {
          display: grid;
          grid-template-columns: 100px 220px 200px 200px 120px;
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          gap: 20px;
          text-align: center;
          align-items: center;
          width: fit-content;
          min-width: 100%;
        }

        .assignment-table tr:hover {
          background-color: #f9fafb;
        }

        .assignment-table td {
          padding: 0;
          font-size: 14px;
          color: #374151;
          font-weight: 500;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .assignment-title-cell {
          color: #1e3a8a;
          font-weight: 500;
        }

        .assignment-title-underline {
          text-decoration: underline;
          cursor: pointer;
        }

        .review-arrow {
          font-size: 20px;
          font-weight: 600;
          color: #000000;
          cursor: pointer;
          display: inline-block;
        }

        .review-arrow:hover {
          color: #1e3a8a;
        }

        .plain-status {
          font-size: 14px;
          font-weight: 600;
          color: white;
        }

        /* Tablet Styles */
        @media (max-width: 1024px) {
          .course-details-container,
          .batch-details-container {
            padding: 24px;
          }

          .tabs-section {
            gap: 100px;
          }

          .course-header-card {
            padding: 24px;
          }

          .course-header-title {
            font-size: 28px;
          }
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .course-details-wrapper {
            margin: 0;
          }

          .course-details-container,
          .batch-details-container {
            padding: 20px;
            border-radius: 8px;
          }

          .course-header-card {
            padding: 24px 20px;
            min-height: auto;
            flex-direction: row;
            align-items: center;
          }

          .course-header-content {
            flex-direction: row;
            gap: 20px;
            align-items: center;
            justify-content: space-between;
          }

          .course-header-left {
            gap: 8px;
            flex: 1;
          }

          .course-header-title {
            font-size: 20px;
          }

          .course-header-right {
            align-items: flex-end;
            width: auto;
            min-width: fit-content;
          }

          .instructors-avatars {
            justify-content: flex-end;
          }

          .tabs-section {
            gap: 40px;
            padding-bottom: 0;
          }

          .tab-button {
            font-size: 14px;
            padding: 12px 0;
          }

          .assignment-header-row {
            overflow-x: auto;
            padding: 0;
          }

          .assignment-header-titles {
            font-size: 12px;
            padding: 12px;
          }

          .assignment-table tr {
            padding: 12px;
          }

          .assignment-table td {
            font-size: 13px;
          }
        }

        /* Small Mobile Styles */
        @media (max-width: 480px) {
          .course-header-card {
            padding: 20px 16px;
          }

          .course-header-content {
            gap: 12px;
          }

          .course-header-title {
            font-size: 18px;
          }

          .course-header-left {
            gap: 6px;
          }

          .course-header-left p {
            font-size: 11px !important;
          }

          .plain-status,
          .created-date-right,
          .show-all-people {
            font-size: 10px !important;
          }

          .avatar {
            width: 24px !important;
            height: 24px !important;
          }

          .instructors-avatars {
            gap: 8px;
          }

          .course-header-right {
            gap: 6px;
          }

          .tabs-section {
            gap: 24px;
          }

          .tab-button {
            font-size: 13px;
            padding: 10px 0;
          }

          .batch-details-container {
            padding: 16px;
          }

          .assignment-header-titles {
            font-size: 11px;
            gap: 10px;
            grid-template-columns: 80px 180px 160px 160px 100px;
            min-width: 680px;
            padding: 14px 12px;
          }

          .assignment-table tr {
            gap: 10px;
            grid-template-columns: 80px 180px 160px 160px 100px;
            min-width: 680px;
            padding: 14px 12px;
          }

          .assignment-table td {
            font-size: 12px;
          }
        }

        /* Extra Small Mobile */
        @media (max-width: 360px) {
          .course-details-container,
          .batch-details-container {
            padding: 12px;
          }

          .course-header-card {
            padding: 16px 12px;
          }

          .course-header-title {
            font-size: 18px;
          }

          .tabs-section {
            gap: 16px;
          }

          .assignment-header-titles {
            grid-template-columns: 60px 150px 140px 140px 80px;
            min-width: 570px;
            gap: 8px;
            padding: 12px 10px;
          }

          .assignment-table tr {
            grid-template-columns: 60px 150px 140px 140px 80px;
            min-width: 570px;
            gap: 8px;
            padding: 12px 10px;
          }
        }
      `}</style>

      <div className="course-details-wrapper">
        <div className="course-details-container">
          <div className="course-header-card">
            <div className="course-header-content">
              <div className="course-header-left">
                <h1 className="course-header-title">{course.title}</h1>
                <p style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>{batch.batchName}</p>
                <p style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}>{batch.batchCode}</p>
              </div>

              <div className="course-header-right">
                <span className="plain-status">{batch.status}</span>

                <div className="instructors-avatars" style={{ marginTop: "8px" }}>
                  {course.instructors?.map((inst) => (
                    <img key={inst.id} src={inst.avatar} className="avatar" alt="Instructor" />
                  ))}
                </div>

                <button
                  className="show-all-people"
                  onClick={() => navigate(`/instructor/course/${courseId}/batch/${batchCode}/people`)}
                  style={{ marginTop: "6px" }}
                >
                  Show all people
                </button>

                <div className="created-date-right" style={{ marginTop: "6px" }}>
                  Session Date : {batch.sessionDate}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="batch-details-container">
          <div className="tabs-section">
            {["Assignments", "Mock Interviews", "Materials", "Feedback"].map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(tab);
                  setViewMode("assignments");
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {viewMode === "review" ? (
            <AssignmentReview
              assignmentId={selectedAssignment!}
              course={course}
              batch={batch}
              onBack={() => {
                setSelectedAssignment(null);
                setViewMode("assignments");
              }}
            />
          ) : activeTab === "Assignments" ? (
            <>
              <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "12px" }}>
                <button
                  type="button"
                  className="action-icon-btn"
                  onClick={() => setOpenCreateAssignment(true)}
                >
                  <Plus width="20" height="20" />
                </button>

                <button className="action-icon-btn">
                  <Trash2 width="18" height="18" />
                </button>
              </div>

              <div className="assignment-scroll-wrapper">
                <div className="assignment-header-row">
                  <div className="assignment-header-titles">
                    <span>Sl No.</span>
                    <span>Assignment</span>
                    <span>Created Date</span>
                    <span>Due Date</span>
                    <span>Review</span>
                  </div>
                </div>

                <table className="assignment-table">
                  <tbody>
                    {assignments.length > 0 ? (
                      assignments.map((assignment, index) => (
                        <tr key={assignment.id}>
                          <td>{index + 1}</td>

                          <td className="assignment-title-cell">
                            <span
                              className="assignment-title-underline"
                              onClick={() => setEditingAssignmentModal(assignment)}
                              style={{ cursor: "pointer" }}
                            >
                              {assignment.title}
                            </span>
                          </td>

                          <td>{assignment.createdDate}</td>
                          <td>{assignment.dueDate}</td>

                          <td>
                          <span
                            className="review-arrow"
                            onClick={() => {
                              setSelectedAssignment(assignment.id);
                              setViewMode("review");
                            }}
                          >
                            →
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center", padding: "20px", color: "#9ca3af", minWidth: "100%" }}>
                        No assignments yet. Create one to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              </div>
            </>
          ) : activeTab === "Mock Interviews" ? (
            <MockInterviews batchName={batch.batchName} batchCode={batch.batchCode} sessionDate={batch.sessionDate} />
          ) : activeTab === "Materials" ? (
            <Materials course={course} batch={batch} onBack={() => setActiveTab("Assignments")} />
          ) : (
            <FeedbackTab />
          )}
        </div>

        {selectedAssignmentDetail && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1200,
              padding: "20px",
            }}
            onClick={() => setSelectedAssignmentDetail(null)}
          >
            <div
              style={{
                width: "700px",
                maxWidth: "100%",
                background: "#ffffff",
                borderRadius: "14px",
                padding: "28px 32px 24px",
                boxSizing: "border-box",
                maxHeight: "90vh",
                overflowY: "auto",
                position: "relative",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "600", color: "#001f5b", margin: 0 }}>
                  Assignment Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedAssignmentDetail(null)}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  background: "none",
                  border: "none",
                  fontSize: "24px",
                  cursor: "pointer",
                  color: "#6b7280",
                }}
              >
                ×
              </button>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                    Title
                  </label>
                  <div style={{ padding: "10px 12px", background: "#f9fafb", border: "1px solid #d3d6e0", borderRadius: "8px", fontSize: "14px", color: "#000000" }}>
                    {selectedAssignmentDetail.title}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                      Created Date
                    </label>
                    <div style={{ padding: "10px 12px", background: "#f9fafb", border: "1px solid #d3d6e0", borderRadius: "8px", fontSize: "14px", color: "#000000" }}>
                      {selectedAssignmentDetail.createdDate}
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                      Due Date
                    </label>
                    <div style={{ padding: "10px 12px", background: "#f9fafb", border: "1px solid #d3d6e0", borderRadius: "8px", fontSize: "14px", color: "#000000" }}>
                      {selectedAssignmentDetail.dueDate}
                    </div>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                    Description
                  </label>
                  <div
                    style={{ minHeight: "120px", padding: "12px", background: "#f9fafb", border: "1px solid #d3d6e0", borderRadius: "8px", fontSize: "14px", color: "#374151", lineHeight: "1.6" }}
                    dangerouslySetInnerHTML={{ __html: selectedAssignmentDetail.description }}
                  />
                </div>

                {selectedAssignmentDetail.attachedFiles.length > 0 && (
                  <div style={{ border: "1px solid #d3d6e0", borderRadius: "8px", padding: "12px", background: "#f9fafb" }}>
                    <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "12px", display: "block" }}>
                      Attached Files ({selectedAssignmentDetail.attachedFiles.length})
                    </label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {selectedAssignmentDetail.attachedFiles.map((file, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "#ffffff", borderRadius: "6px", border: "1px solid #e5e7eb" }}
                        >
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937" }}>
                              {file.name}
                            </div>
                            <div style={{ fontSize: "12px", color: "#9ca3af", marginTop: "4px" }}>
                              {(file.size / 1024).toFixed(2)} KB
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const fileURL = URL.createObjectURL(file);
                              window.open(fileURL, "_blank");
                            }}
                            style={{ padding: "6px 12px", fontSize: "12px", backgroundColor: "#001f5b", color: "#ffffff", border: "none", borderRadius: "4px", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}
                          >
                            View
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSelectedAssignmentDetail(null)}
                  style={{ width: "100%", padding: "10px 0", background: "#001f5b", color: "#ffffff", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: "500", cursor: "pointer", fontFamily: "inherit", marginTop: "8px" }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        <CreateAssignmentModal
          open={openCreateAssignment || editingAssignmentModal !== null}
          onClose={() => {
            setOpenCreateAssignment(false);
            setEditingAssignmentModal(null);
          }}
          editingAssignment={editingAssignmentModal}
          classroom={course?.title || "JAVA"}
          batchCode={batch?.batchCode}
          onSubmit={(assignmentData) => {
            if (editingAssignmentModal) {
              setAssignments(assignments.map(a => 
                a.id === editingAssignmentModal.id 
                  ? {
                      ...a,
                      title: assignmentData.title,
                      description: assignmentData.description,
                      createdDate: assignmentData.createdDate,
                      dueDate: assignmentData.dueDate,
                      attachedFiles: assignmentData.attachedFiles,
                    }
                  : a
              ));
              setEditingAssignmentModal(null);
            } else {
              const newAssignment: Assignment = {
                id: assignments.length + 1,
                title: assignmentData.title,
                description: assignmentData.description,
                createdDate: assignmentData.createdDate,
                dueDate: assignmentData.dueDate,
                attachedFiles: assignmentData.attachedFiles,
              };
              setAssignments([...assignments, newAssignment]);
            }
            setOpenCreateAssignment(false);
          }}
        />
      </div>
    </div>
  );
};

export default BatchDetailsPage;