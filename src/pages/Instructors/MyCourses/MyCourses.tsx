// MyCourses.tsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Copy, Filter, Trash2, ChevronRight } from "lucide-react";
import { coursesData } from "../../../data/data";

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
  const navigate = useNavigate();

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
  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .course-details-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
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
          padding: 32px;
          margin-bottom: 32px;
          color: white;
          width: 762px;
          height: 223px;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .course-header-card::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 400px;
          height: 400px;
          background: rgba(59, 130, 246, 0.15);
          border-radius: 50%;
          filter: blur(60px);
        }

        .course-header-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          z-index: 1;
          gap: 40px;
        }

        .course-header-left {
          display: flex;
          gap: 24px;
          flex: 1;
        }

        .course-header-image {
          width: 240px;
          height: 160px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }

        .course-header-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex: 1;
          min-height: 160px;
        }

        .course-code-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .course-header-title {
          font-size: 36px;
          font-weight: 700;
          margin: 0;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .course-meta-info {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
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
          font-size: 14px;
          font-weight: 600;
        }

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          min-width: 120px;
        }

        .instructors-avatars {
          display: flex;
          gap: -10px;
          justify-content: center;
        }

        .avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 3px solid white;
          object-fit: cover;
          margin-left: -10px;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .show-all-link {
          font-size: 13px;
          color: white;
          text-decoration: none;
          cursor: pointer;
          opacity: 0.9;
          transition: opacity 0.2s;
          font-weight: 500;
        }

        .show-all-link:hover {
          opacity: 1;
        }

        .search-filter-section {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px 32px;
          margin-bottom: 24px;
          width : 762px;
          height : 67px;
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
          width: 100%;
          padding: 12px 16px 12px 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-family: 'Mada', sans-serif;
          font-size: 14px;
          color: #6b7280;
          background-color: #f9fafb;
          width:258px;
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
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          width: 762px;
          overflow: hidden;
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
          margin-top: 16px;
          -webkit-overflow-scrolling: touch;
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
          min-width: 1000px;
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
      `}</style>

      <div className="course-details-wrapper">
        <button className="back-button" onClick={onBack}>
          ← Back to Courses
        </button>

        {/* Course Header Card */}
        <div className="course-header-card">
          <div className="course-header-content">
            <div className="course-header-left">
              <img
                src={course.image}
                alt={course.title}
                className="course-header-image"
              />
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
                  <div className="course-meta-item">
                    <span className="meta-label">Created Date : dd/mm/yyyy</span>
                    <span className="meta-value">{course.date}</span>
                  </div>
                </div>
              </div>
            </div>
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
              <a className="show-all-link">Show all people</a>
            </div>
          </div>
        </div>

        {/* Search Filter Section */}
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
              <button className="action-button" title="Add batch">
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

        {/* Batch Section */}
        <div className="batch-section">
          <div className="batch-header">
            <h2 className="batch-title"></h2>
          </div>

          {/* Scrollable Table Wrapper */}
          {course.batches && course.batches.length > 0 ? (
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
                  {course.batches.map((batch, index) => (
                    <tr key={index}>
                      <td>{batch.batchCode}</td>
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
                          style={{
                            color: "#1e3a8a",
                            textDecoration: "underline",
                            cursor: "pointer",
                          }}
                        >
                          Open
                        </a>
                      </td>
                      <td>
                        <ChevronRight
                          width="16"
                          height="16"
                          color="#6b7280"
                          style={{ cursor: "pointer" }}
                        />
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
    </div>
  );
};

export default MyCourses;
