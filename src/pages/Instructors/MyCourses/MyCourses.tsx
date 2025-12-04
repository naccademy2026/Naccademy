// MyCourses.tsx

import React, { useState } from "react";
import { Edit2, Trash2, ChevronRight, Plus, Copy, Filter } from "lucide-react";
import { coursesData } from "../../../data/data";
import CreateBatchModal from "./CreateBatchModal";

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
  batches?: Batch[];
  instructors?: Array<{ id: string; avatar: string }>;
}

interface MyCoursesProps {
  onViewMore: (course: Course) => void;
}

const MyCourses: React.FC<MyCoursesProps> = ({ onViewMore }) => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleViewMore = (course: Course) => {
    setSelectedCourse(course);
    onViewMore(course);
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  // If a course is selected, show course details
  if (selectedCourse) {
    return <CourseDetailsView course={selectedCourse} onBack={handleBack} />;
  }

  // Otherwise show courses list
  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .my-courses-wrapper {
          width: 762px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          font-family: 'Mada', sans-serif;
        }

        .courses-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
        }

        .courses-title {
          font-size: 32px;
          font-weight: 700;
          color: #000000;
          margin: 0;
          font-family: 'Mada', sans-serif;
          letter-spacing: -0.5px;
        }

        .delete-button {
          width: 40px;
          height: 40px;
          border: none;
          background-color: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .delete-button:hover {
          background-color: #f3f4f6;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .course-card {
          display: flex;
          gap: 24px;
          padding: 24px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          transition: all 0.2s;
        }

        .course-card:hover {
          border-color: #d1d5db;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .course-image {
          width: 210px;
          height: 140px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .course-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .course-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .course-meta {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .course-code-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-family: 'Mada', sans-serif;
        }

        .course-date {
          font-size: 14px;
          color: #6b7280;
          font-weight: 400;
          font-family: 'Mada', sans-serif;
        }

        .course-title {
          font-size: 20px;
          font-weight: 600;
          color: #000000;
          margin: 8px 0 0 0;
          font-family: 'Mada', sans-serif;
        }

        .view-more-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #1e3a8a;
          text-decoration: underline;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 0;
          font-family: 'Mada', sans-serif;
        }

        .view-more-link:hover {
          color: #1e40af;
        }

        .empty-state {
          text-align: center;
          padding: 60px 40px;
          color: #6b7280;
        }

        .empty-state-title {
          font-size: 18px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 8px;
          font-family: 'Mada', sans-serif;
        }
      `}</style>

      <div className="my-courses-wrapper">
        {/* Header */}
        <div className="courses-header">
          <h1 className="courses-title">My Courses</h1>
          <button className="delete-button" title="Delete course">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>

        {/* Courses Grid */}
        {coursesData && coursesData.length > 0 ? (
          <div className="courses-grid">
            {coursesData.map((course) => (
              <div key={course.id} className="course-card">
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-image"
                />

                <div className="course-content">
                  <div className="course-info">
                    <div className="course-meta">
                      <div>
                        <p className="course-code-label">Course Code</p>
                        <h3 className="course-title">{course.title}</h3>
                      </div>
                      <span className="course-date">{course.date}</span>
                    </div>
                  </div>

                  <button
                    className="view-more-link"
                    onClick={() => handleViewMore(course)}
                  >
                    View more
                    <ChevronRight
                      style={{
                        width: "16px",
                        height: "16px",
                      }}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state-title">No Courses Yet</p>
            <p>You haven't created any courses yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Course Details Component
interface CourseDetailsViewProps {
  course: Course;
  onBack: () => void;
}

const CourseDetailsView: React.FC<CourseDetailsViewProps> = ({ course, onBack }) => {
  const [showPeopleModal, setShowPeopleModal] = useState(false);
  const [showCreateBatchModal, setShowCreateBatchModal] = useState(false);
  const [batches, setBatches] = useState(course.batches || []);
  const [editingBatch, setEditingBatch] = useState<number | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);

  const handleCreateBatch = (batchData: any) => {
    const newBatch = {
      batchCode: batchData.batchCode,
      batchName: batchData.batchName,
      sessionDate: batchData.sessionDate,
      time: batchData.sessionTime,
      status: batchData.status === "Status" ? "Yet to Start" : batchData.status,
      students: 0,
      sessionLink: batchData.sessionLink,
    };
    setBatches([...batches, newBatch]);
    setShowCreateBatchModal(false);
  };

  const handleDeleteBatch = (index: number) => {
    setBatches(batches.filter((_, i) => i !== index));
  };

  // If a batch is selected, show batch details
  if (selectedBatch) {
    return <BatchDetailsView batch={selectedBatch} course={course} onBack={() => setSelectedBatch(null)} />;
  }

  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .course-details-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin-left: 0;
        }

        .course-details-container {
          width: 762px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin: 0;
          margin-bottom: 24px;
          height: 223px;
        }

        .back-button {
          background: none;
          border: none;
          color: #1e3a8a;
          cursor: pointer;
          font-size: 16px;
          font-family: 'Mada', sans-serif;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0;
          transition: color 0.2s;
        }

        .back-button:hover {
          color: #1e40af;
        }
        .course-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 32px 32px 32px 32px;
          margin:0;
          color: white;
          width: 100%;
          height: 175px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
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

        .course-image-container {
          display: none;
        }

        .course-header-info {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          flex: 1;
          gap: 16px;
          width: 100%;
        }

        .course-code-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          align-self: flex-start;
        }

        .course-header-title {
          font-size: 32px;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
        }

        .course-meta-info {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 100px;
          margin-top: 20px;
        }

        .course-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-label {
          font-size: 11px;
          opacity: 0.75;
          font-weight: 500;
        }

        .meta-value {
          font-size: 13px;
          font-weight: 600;
        }

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          min-width: 150px;
          justify-content: flex-start;
        }

        .instructors-avatars {
          display: flex;
          gap: -10px;
          justify-content: flex-end;
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid rgba(255, 255, 255, 0.3);
          object-fit: cover;
          margin-left: -10px;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .show-all-link {
          font-size: 12px;
          color: white;
          text-decoration: none;
          cursor: pointer;
          opacity: 0.95;
          transition: opacity 0.2s;
          font-weight: 500;
          white-space: nowrap;
        }

        .show-all-link:hover {
          opacity: 1;
        }

        .created-date-right {
          font-size: 13px;
          font-weight: 600;
          color: white;
          text-align: right;
          white-space: nowrap;
        }

        .search-filter-section {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 20px 32px;
          margin-bottom: 24px;
          width: 762px;
          margin-left: 0;
          box-sizing: border-box;
          height:67px;
        }

        .search-filter-wrapper {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .search-input-wrapper {
          flex: 1;
          position: relative;
        }

        .search-input {
          width: 258px  ;
          padding: 12px 16px 12px 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-family: 'Mada', sans-serif;
          font-size: 14px;
          color: #6b7280;
          background-color: #f9fafb;
          height:37px;
        }

        .search-input::placeholder {
          color: #9ca3af;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }

        .batch-section {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          width: 762px;
          margin-left: 0;
          overflow: hidden;
          box-sizing: border-box;
        }

        .batch-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .batch-title {
          font-size: 18px;
          font-weight: 600;
          color: #000000;
          margin: 0;
        }

        .batch-actions {
          display: flex;
          gap: 12px;
        }

        .action-button {
          width: 40px;
          height: 40px;
          border: none;
          background-color: transparent;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .action-button:hover {
          background-color: #f3f4f6;
        }

        .table-wrapper {
          overflow-x: auto;
          overflow-y: hidden;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          margin-top: 0;
          -webkit-overflow-scrolling: touch;
          width: 100%;
          box-sizing: border-box;
        }

        .table-wrapper::-webkit-scrollbar {
          height: 8px;
        }

        .table-wrapper::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 4px;
        }

        .table-wrapper::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 4px;
        }

        .table-wrapper::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        .batches-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 100%;
        }

        .table-header {
          background-color: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .table-header th {
          padding: 16px;
          text-align: left;
          font-size: 14px;
          font-weight: 600;
          color: #000000;
          font-family: 'Mada', sans-serif;
          white-space: nowrap;
        }

        .table-body td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
          color: #374151;
          white-space: nowrap;
        }

        .table-body tr:hover {
          background-color: #f9fafb;
        }

        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
        }

        .status-active {
          background-color: #dcfce7;
          color: #166534;
        }

        .status-inactive {
          background-color: #fee2e2;
          color: #991b1b;
        }

        .status-scheduled {
          background-color: #fef3c7;
          color: #92400e;
        }

        .empty-message {
          text-align: center;
          padding: 40px;
          color: #6b7280;
        }

        .action-icons-wrapper {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .edit-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: all 0.2s;
        }

        .edit-icon-btn:hover {
          color: #1e3a8a;
          transform: scale(1.1);
        }

        .delete-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: all 0.2s;
        }

        .delete-icon-btn:hover {
          color: #dc2626;
          transform: scale(1.1);
        }

        .session-link {
          color: #1e3a8a;
          text-decoration: underline;
          cursor: pointer;
          font-weight: 500;
          transition: color 0.2s;
        }

        .session-link:hover {
          color: #1e40af;
        }
      `}</style>

      <div className="course-details-wrapper">
        <button className="back-button" onClick={onBack}>
          ← Back to Courses
        </button>

        {/* Course Header Card - Separate Container */}
        <div className="course-details-container">
          <div className="course-header-card">
            <div className="course-header-content">
              <div className="course-header-left">
                {/* Course Info - Left Side */}
                <div className="course-header-info">
                  <div>
                    <p className="course-code-label">Course Code</p>
                    <h1 className="course-header-title">{course.title}</h1>
                  </div>
                  <div className="course-meta-info">
                    <div className="course-meta-item">
                      <span className="meta-label">Course Code</span>
                      <span className="meta-value">{course.courseCode}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructors Section - Right Side */}
              <div className="course-header-right">
                <div className="instructors-avatars">
                  {course.instructors && course.instructors.length > 0
                    ? course.instructors.map((instructor) => (
                        <img
                          key={instructor.id}
                          src={instructor.avatar}
                          alt="Instructor"
                          className="avatar"
                        />
                      ))
                    : null}
                </div>
                <a className="show-all-link" onClick={() => setShowPeopleModal(true)}>
                  Show all people
                </a>
                <div className="created-date-right">
                  Created Date : {course.date}
                </div>
                {showPeopleModal && (
                  <div
                    style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "rgba(0,0,0,0.5)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 999,
                    }}
                  >
                    <div
                      style={{
                        background: "white",
                        padding: "24px",
                        borderRadius: "12px",
                        width: "400px",
                      }}
                    >
                      <h3 style={{ marginBottom: "16px" }}>All People</h3>

                      {course.instructors?.map((inst) => (
                        <div key={inst.id} style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
                          <img
                            src={inst.avatar}
                            style={{ width: "48px", height: "48px", borderRadius: "50%" }}
                          />
                          <span>Instructor #{inst.id}</span>
                        </div>
                      ))}

                      <button
                        onClick={() => setShowPeopleModal(false)}
                        style={{
                          marginTop: "20px",
                          padding: "10px 16px",
                          background: "#1e3a8a",
                          color: "white",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search Filter Section - Separate Container */}
        <div className="search-filter-section">
          <div className="search-filter-wrapper">
            <div className="search-input-wrapper">
              <svg
                className="search-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Search batch"
              />
            </div>
            <div className="batch-actions">
              <button 
                className="action-button" 
                title="Add batch"
                onClick={() => setShowCreateBatchModal(true)}
              >
                <Plus width="20" height="20" color="#000000" />
              </button>
              <button className="action-button" title="Copy">
                <Copy width="20" height="20" color="#000000" />
              </button>
              <button className="action-button" title="Filter">
                <Filter width="20" height="20" color="#000000" />
              </button>
              <button className="action-button" title="Delete">
                <Trash2 width="20" height="20" color="#000000" />
              </button>
            </div>
          </div>
        </div>

        {/* Batch Section - Separate Container */}
        <div className="batch-section">
          <div className="batch-header">
            <h2 className="batch-title">Batches</h2>
          </div>

          {/* Scrollable Table Wrapper */}
          {batches && batches.length > 0 ? (
            <div className="table-wrapper">
              <table className="batches-table">
                <thead className="table-header">
                  <tr>
                    <th>Batch Code</th>
                    <th>Batch Name</th>
                    <th>Session Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>No. of Students</th>
                    <th>Session Link</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {batches.map((batch, index) => (
                    <tr key={index}>
                      <td 
                        style={{ 
                          cursor: 'pointer', 
                          color: '#1e3a8a', 
                          fontWeight: 500,
                          textDecoration: 'underline'
                        }} 
                        onClick={() => setSelectedBatch(batch)}
                      >
                        {batch.batchCode}
                      </td>
                      <td>{batch.batchName}</td>
                      <td>{batch.sessionDate}</td>
                      <td>{batch.time}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            batch.status === "Active"
                              ? "status-active"
                              : batch.status === "Scheduled"
                              ? "status-scheduled"
                              : batch.status === "In-progress"
                              ? "status-active"
                              : "status-inactive"
                          }`}
                        >
                          {batch.status}
                        </span>
                      </td>
                      <td>{batch.students}</td>
                      <td>
                        <a
                          href={batch.sessionLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="session-link"
                        >
                          Link
                        </a>
                      </td>
                      <td>
                        <div className="action-icons-wrapper">
                          <button
                            className="edit-icon-btn"
                            title="Edit batch"
                            onClick={() => setEditingBatch(index)}
                          >
                            <Edit2 width="18" height="18" />
                          </button>
                          <button
                            className="delete-icon-btn"
                            title="Delete batch"
                            onClick={() => handleDeleteBatch(index)}
                          >
                            <Trash2 width="18" height="18" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-message">
              <p>No batches found. Create a new batch to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Batch Modal */}
      <CreateBatchModal
        isOpen={showCreateBatchModal}
        onClose={() => setShowCreateBatchModal(false)}
        onSubmit={handleCreateBatch}
      />
    </div>
  );
};

// Batch Details Component
interface BatchDetailsViewProps {
  batch: Batch;
  course: Course;
  onBack: () => void;
}

const BatchDetailsView: React.FC<BatchDetailsViewProps> = ({ batch, course, onBack }) => {
  const [activeTab, setActiveTab] = useState("Assignments");
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(null);

  // If an assignment is selected, show review details
  if (selectedAssignment !== null) {
    return (
      <AssignmentReviewView 
        assignmentId={selectedAssignment} 
        course={course}
        batch={batch}
        onBack={() => setSelectedAssignment(null)} 
      />
    );
  }

  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .course-details-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin-left: 0;
        }

        .course-details-container {
          width: 762px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin-bottom: 24px;
        }

        .course-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 32px 32px 32px 32px;
          margin:0;
          color: white;
          width: 100%;
          height: 175px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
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

        .course-code-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          align-self: flex-start;
        }

        .course-header-title {
          font-size: 32px;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
        }

        .course-meta-info {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 100px;
          margin-top: 20px;
        }

        .course-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-label {
          font-size: 11px;
          opacity: 0.75;
          font-weight: 500;
        }

        .meta-value {
          font-size: 13px;
          font-weight: 600;
        }

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
          min-width: 150px;
          justify-content: flex-start;
        }

        .instructors-avatars {
          display: flex;
          gap: -10px;
          justify-content: flex-end;
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid rgba(255, 255, 255, 0.3);
          object-fit: cover;
          margin-left: -10px;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .show-all-link {
          font-size: 12px;
          color: white;
          text-decoration: none;
          cursor: pointer;
          opacity: 0.95;
          transition: opacity 0.2s;
          font-weight: 500;
          white-space: nowrap;
        }

        .show-all-link:hover {
          opacity: 1;
        }

        .created-date-right {
          font-size: 13px;
          font-weight: 600;
          color: white;
          text-align: right;
          white-space: nowrap;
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
          width: 762px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin-bottom: 24px;
        }

        .tabs-section {
          display: flex;
          gap: 24px;
          border-bottom: 1px solid #e5e7eb;
          margin-bottom: 24px;
          padding-bottom: 0;
        }

        .tab-button {
          background: none;
          border: none;
          padding: 12px 0;
          font-size: 15px;
          font-weight: 500;
          color: #6b7280;
          cursor: pointer;
          font-family: 'Mada', sans-serif;
          transition: all 0.2s;
          position: relative;
        }

        .tab-button.active {
          color: #000000;
        }

        .tab-button.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background-color: #1e3a8a;
        }

        .assignment-header-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          gap: 16px;
        }

        .assignment-header-titles {
          display: flex;
          gap: 120px;
        }

        .assignment-header-title {
          font-size: 14px;
          font-weight: 600;
          color: #000000;
        }

        .assignment-actions {
          display: flex;
          gap: 12px;
        }

        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000000;
          transition: all 0.2s;
        }

        .action-icon-btn:hover {
          color: #1e3a8a;
          transform: scale(1.1);
        }

        .assignment-table {
          width: 100%;
          border-collapse: collapse;
        }

        .assignment-table thead {
          background-color: transparent;
          border-bottom: none;
        }

        .assignment-table th {
          padding: 0 0 12px 0;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          color: #6b7280;
          font-family: 'Mada', sans-serif;
          border-bottom: none;
        }

        .assignment-table td {
          padding: 16px 0;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
          color: #374151;
        }

        .assignment-table tr:hover {
          background-color: transparent;
        }

        .add-button {
          background: none;
          border: none;
          color: #000000;
          cursor: pointer;
          font-size: 24px;
          transition: color 0.2s;
          padding: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .add-button:hover {
          color: #1e3a8a;
        }

        .review-arrow {
          color: #1e3a8a;
          cursor: pointer;
          font-weight: 600;
          font-size: 18px;
          transition: all 0.2s;
          user-select: none;
        }

        .review-arrow:hover {
          color: #1e40af;
          transform: translateX(4px);
        }
      `}</style>

      <div className="course-details-wrapper">
        <button className="back-link" onClick={onBack}>
          ← Back to Batches
        </button>

        {/* Course Header Card */}
        <div className="course-details-container">
          <div className="course-header-card">
            <div className="course-header-content">
              <div className="course-header-left">
                <div className="course-header-info">
                  <div>
                    <p className="course-code-label">JAVA</p>
                    <h1 className="course-header-title">{batch.batchName}</h1>
                  </div>
                  <div className="course-meta-info">
                    <div className="course-meta-item">
                      <span className="meta-label">Batch Name</span>
                      <span className="meta-value">{batch.batchCode}</span>
                    </div>
                    <div className="course-meta-item">
                      <span className="meta-label">Batch Code</span>
                      <span className="meta-value">{batch.batchCode}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="course-header-right">
                <div style={{ textAlign: "right" }}>
                  <div className="meta-label">Status</div>
                  <div className="meta-value">{batch.status}</div>
                </div>
                <div className="instructors-avatars">
                  <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
                  <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
                  <img src="https://via.placeholder.com/40" alt="avatar" className="avatar" />
                </div>
                <a className="show-all-link">Show all people</a>
                <div className="created-date-right">
                  Session Date : {batch.sessionDate}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Details Container */}
        <div className="batch-details-container">
          <div className="tabs-section">
            <button 
              className={`tab-button ${activeTab === "Assignments" ? "active" : ""}`}
              onClick={() => setActiveTab("Assignments")}
            >
              Assignments
            </button>
            <button 
              className={`tab-button ${activeTab === "Mock Interviews" ? "active" : ""}`}
              onClick={() => setActiveTab("Mock Interviews")}
            >
              Mock Interviews
            </button>
            <button 
              className={`tab-button ${activeTab === "Materials" ? "active" : ""}`}
              onClick={() => setActiveTab("Materials")}
            >
              Materials
            </button>
            <button 
              className={`tab-button ${activeTab === "Feedback" ? "active" : ""}`}
              onClick={() => setActiveTab("Feedback")}
            >
              Feedback
            </button>
          </div>

          {/* Header with Column Titles and Action Buttons */}
          <div className="assignment-header-section">
            <div className="assignment-header-titles">
              <span className="assignment-header-title">Assignment</span>
              <span className="assignment-header-title">Created Date</span>
              <span className="assignment-header-title">Due Date</span>
            </div>
            <div className="assignment-actions">
              <button className="action-icon-btn" title="Add">
                +
              </button>
              <button className="action-icon-btn" title="Delete">
                <Trash2 width="18" height="18" />
              </button>
            </div>
          </div>

          {/* Assignments Table */}
          <table className="assignment-table">
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Sl No.</th>
                <th style={{ width: "30%" }}></th>
                <th style={{ width: "20%" }}></th>
                <th style={{ width: "20%" }}></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(1)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(2)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(3)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(4)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(5)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
              <tr>
                <td>6</td>
                <td>Title</td>
                <td>dd/mm/yyyy</td>
                <td style={{ textAlign: "right" }}>
                  <span 
                    className="review-arrow"
                    onClick={() => setSelectedAssignment(6)}
                    title="Click to view review"
                  >
                    →
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Assignment Review Component
interface AssignmentReviewViewProps {
  assignmentId: number;
  course: Course;
  batch: Batch;
  onBack: () => void;
}

const AssignmentReviewView: React.FC<AssignmentReviewViewProps> = ({ assignmentId, course, batch, onBack }) => {
  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .review-wrapper {
          max-width: 1000px;
          font-family: 'Mada', sans-serif;
          margin-left: 0;
        }

        .review-back-link {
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
        }

        .review-back-link:hover {
          color: #1e40af;
        }

        .review-header-section {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
          width:762px;
          height:76px;
        }

        .review-title {
          font-size: 24px;
          font-weight: 600;
          color: #000000;
          margin: 0 0 16px 0;
        }

        .review-meta {
          display: flex;
          gap: 32px;
        }

        .review-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .review-meta-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
          text-transform: uppercase;
        }

        .review-meta-value {
          font-size: 14px;
          color: #000000;
          font-weight: 600;
        }

        .review-submissions-container {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 0;
          margin-bottom: 24px;
          overflow: hidden;
        }

        .review-section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 24px;
          border-bottom: 1px solid #e5e7eb;
          background-color: #f9fafb;
        }

        .review-section-title {
          font-size: 16px;
          font-weight: 600;
          color: #000000;
          margin: 0;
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
        }

        .review-table td {
          padding: 16px 24px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
          color: #374151;
        }

        .review-table tr:hover {
          background-color: #f9fafb;
        }

        .review-table tbody tr:last-child td {
          border-bottom: none;
        }
      `}</style>

      <div className="review-wrapper">
        <button className="review-back-link" onClick={onBack}>
          ← Review
        </button>

        {/* Assignment Header */}
        <div className="review-header-section">
          <h2 className="review-title">Assignment {assignmentId}</h2>
          <div className="review-meta">
            <div className="review-meta-item">
              <span className="review-meta-label">Assignment</span>
              <span className="review-meta-value">Name</span>
            </div>
            <div className="review-meta-item">
              <span className="review-meta-label">Created Date</span>
              <span className="review-meta-value">dd/mm/yyyy</span>
            </div>
            <div className="review-meta-item">
              <span className="review-meta-label">Due Date</span>
              <span className="review-meta-value">dd/mm/yyyy</span>
            </div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="review-submissions-container">
          <div className="review-section-header">
            <h3 className="review-section-title">← Review</h3>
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
              <tr>
                <td>1</td>
                <td>Name</td>
                <td>Name</td>
                <td>dd/mm/yyyy</td>
                <td>dd/mm/yyyy</td>
                <td>Text</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Name</td>
                <td>Name</td>
                <td>dd/mm/yyyy</td>
                <td>dd/mm/yyyy</td>
                <td>Text</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Name</td>
                <td>Name</td>
                <td>dd/mm/yyyy</td>
                <td>dd/mm/yyyy</td>
                <td>Text</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Name</td>
                <td>Name</td>
                <td>dd/mm/yyyy</td>
                <td>dd/mm/yyyy</td>
                <td>Text</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
