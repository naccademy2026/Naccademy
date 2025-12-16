import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Edit2, Trash2, ChevronRight, Plus } from "lucide-react";
import { coursesData } from "../../../data/data";
import CreateBatchModal from "./CreateBatchModal";
import CreateAssignmentModal from "./CreateAssignmentModal";
import AssignmentReview from "./AssignmentReview";
import MockInterviews from "./Mockinterview";
import Materials from "./Materials";
import FeedbackTab from "./FeedBack";
import FilterIcon from '../../../assets/icons/state_Filter.svg';
import PlusIcon from '../../../assets/icons/state_Plusicon.svg';
import CopyIcon from '../../../assets/icons/state_Copyicon.svg';
import ShowPeopleView from './ShowDetailsPage';
// import DeleteIcon from '../../../assets/icons/state_Deleteicon.svg';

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

interface Assignment {
  id: number;
  title: string;
  description: string;
  createdDate: string;
  dueDate: string;
  attachedFiles: File[];
}

interface MyCoursesProps {
  onViewMore: (course: Course) => void;
}

const MyCourses: React.FC<MyCoursesProps> = ({ onViewMore }) => {
  const location = useLocation();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [openCreateAssignment, setOpenCreateAssignment] = useState(false);
  const [initialStatusFilter, setInitialStatusFilter] = useState<string | null>(null);

  // Check if we came from Explore more with a status filter
  useEffect(() => {
    if (location.state && (location.state as any).statusFilter) {
      const statusFilter = (location.state as any).statusFilter;
      setInitialStatusFilter(statusFilter);
      // Select the first course to show batch details
      if (coursesData && coursesData.length > 0) {
        setSelectedCourse(coursesData[0]);
      }
    }
  }, [location.state]);
  const handleViewMore = (course: Course) => {
    setSelectedCourse(course);
    onViewMore(course);
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  // If a course is selected, show course details
  if (selectedCourse) {
    return (
      <CourseDetailsView 
        course={selectedCourse} 
        onBack={handleBack}
        openCreateAssignment={openCreateAssignment}
        setOpenCreateAssignment={setOpenCreateAssignment}
        initialStatusFilter={initialStatusFilter}
      />
    );
  }

  // Otherwise show courses list
  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Mada', sans-serif;
        }

        body {
          font-family: 'Mada', sans-serif;
        }

        .my-courses-wrapper {
          font-family: 'Mada', sans-serif;
        }

        .courses-title {
          font-family: 'Mada', sans-serif;
        }

        .course-code-label {
          font-family: 'Mada', sans-serif;
        }

        .course-date {
          font-family: 'Mada', sans-serif;
        }

        .course-title {
          font-family: 'Mada', sans-serif;
        }

        .view-more-link {
          font-family: 'Mada', sans-serif;
        }

        .empty-state-title {
          font-family: 'Mada', sans-serif;
        }

        .course-details-wrapper {
          font-family: 'Mada', sans-serif;
        }

        .back-button {
          font-family: 'Mada', sans-serif;
        }

        .course-header-title {
          font-family: 'Mada', sans-serif;
        }

        .search-input {
          font-family: 'Mada', sans-serif;
        }

        .batch-title {
          font-family: 'Mada', sans-serif;
        }

        .table-header th {
          font-family: 'Mada', sans-serif;
        }

        .tab-button {
          font-family: 'Mada', sans-serif;
        }

        .show-all-people {
          font-family: 'Mada', sans-serif;
          background: none;
          border: none;
          padding: 0;
        }

        .filter-dropdown-item {
          font-family: 'Mada', sans-serif;
        }

        .assignment-header-title {
          font-family: 'Mada', sans-serif;
          text-align:center;
        }

        .session-link {
          font-family: 'Mada', sans-serif;
        }

        .my-courses-wrapper {
          width: 1165px;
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

        .plus-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          color: #000000;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s;
        }

        .plus-button:hover {
          color: #1e3a8a;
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
  openCreateAssignment: boolean;
  setOpenCreateAssignment: (value: boolean) => void;
  initialStatusFilter?: string | null;
}

const CourseDetailsView: React.FC<CourseDetailsViewProps> = ({ 
  course, 
  onBack,
  openCreateAssignment,
  setOpenCreateAssignment,
  initialStatusFilter
}) => {
  const [showCreateBatchModal, setShowCreateBatchModal] = useState(false);
  const [batches, setBatches] = useState(course.batches || []);
  const [editingBatch, setEditingBatch] = useState<number | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string | null>(initialStatusFilter || null);
  const [showPeoplePage, setShowPeoplePage] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [batchToDelete, setBatchToDelete] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<Batch | null>(null);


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

  const handleSave = (index: number) => {
    if (editFormData) {
      const updatedBatches = [...batches];
      updatedBatches[index] = editFormData;
      setBatches(updatedBatches);
      setEditingBatch(null);
      setEditFormData(null);
    }
  };

 if (showPeoplePage) {
  return (
    <ShowPeopleView 
      onBack={() => setShowPeoplePage(false)}
    />
  );
}

  // If a batch is selected, show batch details
  if (selectedBatch) {
    return (
      <BatchDetailsView 
        batch={selectedBatch} 
        course={course} 
        openCreateAssignment={openCreateAssignment}
        setOpenCreateAssignment={setOpenCreateAssignment}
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
          width: 1165px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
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
          padding: 32px 32px 27px 32px;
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
          width: 613px;
          height: 151px;
          padding-bottom: 5px;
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
          gap: 8px;
          width: 100%;
        }

        .course-header-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 50px;
          line-height: 1.2;
          order: 1;
          font-family: 'Mada', sans-serif;
        }

        .course-code-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          align-self: flex-start;
          order: 2;
          font-family: 'Mada', sans-serif;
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
          gap: 8px;
          min-width: auto;
          margin-right:-425px;
          justify-content: flex-start;
        }

        .avatars-and-link {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-end;
          width: 100%;
        }

        .instructors-avatars {
          display: flex;
          gap: 4px;
          justify-content: flex-end;
          align-items: center;
          width: 103px;
          height: 31.57px;
        }

        .avatar {
          width: 31.57px;
          height: 31.57px;
          border-radius: 50%;
          border: none;
          object-fit: cover;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .avatar:hover {
          transform: scale(1.1);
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
          font-family: 'Mada', sans-serif;
        }

        .show-all-people:hover {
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
          padding: 12px 20px 12px 20px;
          margin-bottom: 24px;
          width: 1165px;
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
          color: #000000;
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
          align-items:center;
        }

        .batch-section {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          width: 1165px;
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
          font-family: 'Mada', sans-serif;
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
          .table-header th,
        .table-body td {
          text-align: center !important;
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
        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 6px;
        }

        .action-icon-btn:hover {
          background-color: #f3f4f6;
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
                <div className="course-header-info">
                  <div>
                    <h1 className="course-header-title">{course.title}</h1>
                    <p className="course-code-label">{course.courseCode}</p>
                  </div>
                </div>
              </div>

              <div className="course-header-right">
                <div className="avatars-and-link">
                  <div className="instructors-avatars">
                    {course.instructors && course.instructors.length > 0
                      ? course.instructors.map((instructor) => (
                          <img
                            key={instructor.id}
                            src={instructor.avatar}
                            alt="Instructor"
                            className="avatar"
                            title="Instructor"
                          />
                        ))
                      : null}
                  </div>
                  <a className="show-all-people"onClick={() => setShowPeoplePage(true)}>Show all people</a>
                </div>
                <div className="created-date-right">
                  Created Date : {course.date}
                </div>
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
              type="text" className="search-input" placeholder="Search batch" value={searchQuery}onChange={(e) => setSearchQuery(e.target.value)}/>
            </div>
            <div className="batch-actions">
              <button 
                className="action-button" 
                title="Add batch"
                onClick={() => setShowCreateBatchModal(true)}
              >
                <img src={PlusIcon} alt="Add batch" width="20" height="20" />
              </button>
              <button className="action-button" title="Copy">
                <img src={CopyIcon} alt="Copy" width="20" height="20" />
              </button>
              <div style={{ position: "relative" }}>
  <button
    className="action-button"
    title="Filter"
    onClick={() => setShowFilterDropdown(prev => !prev)}
  >
    <img src={FilterIcon} alt="Filter" width="20" height="20" />
  </button>
    </div>

            </div>
          </div>
        </div>
        {/* Batch Section - Separate Container */}
        <div className="batch-section">
          <div className="batch-header">
            <h2 className="batch-title">Batches</h2>
            {selectedStatusFilter && (
            <span
              style={{
                background: "#e0e7ff",
                color: "#1e3a8a",
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "12px",
                marginLeft: "10px",
              }}
            >
              Filter: {selectedStatusFilter}
            </span>
          )}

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
                    <th id="status-header-cell" style={{ position: "relative" }}>Status {showFilterDropdown && (
                    <div
                      style={{
                        position: "absolute",
                        top: "-0%",     // top of the status header cell
                        left: "0",
                        background: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        width: "180px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        zIndex: 9999
                      }}
                    >
                      <div
                        className="hover:bg-gray-100 cursor-pointer px-4 py-2"
                        onClick={() => {
                          setSelectedStatusFilter("Completed");
                          setShowFilterDropdown(false);
                        }}
                      >
                        Completed
                      </div>

                      <div
                        className="hover:bg-gray-100 cursor-pointer px-4 py-2"
                        onClick={() => {
                          setSelectedStatusFilter("In-progress");
                          setShowFilterDropdown(false);
                        }}
                      >
                        In-progress
                      </div>

                      <div
                        className="hover:bg-gray-100 cursor-pointer px-4 py-2"
                        onClick={() => {
                          setSelectedStatusFilter("Yet to Start");
                          setShowFilterDropdown(false);
                        }}
                      >
                        Yet to Start
                      </div>

                      <div
                        className="hover:bg-gray-100 cursor-pointer px-4 py-2 text-red-500"
                        onClick={() => {
                          setSelectedStatusFilter(null);
                          setShowFilterDropdown(false);
                        }}
                      >
                        Reset
                      </div>
                    </div>
                  )}
                  </th>
                    <th>No. of Students</th>
                    <th>Session Link</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {batches
                  .filter(batch => {
                    // STATUS FILTER
                    if (selectedStatusFilter && batch.status.toLowerCase() !== selectedStatusFilter.toLowerCase()) {
                      return false;
                    }
                    // SEARCH FILTER
                    if (searchQuery.trim() !== "") {
                      return batch.batchName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            batch.batchCode.toLowerCase().includes(searchQuery.toLowerCase());
                    }

                    return true;
                  })

                  .map((batch, index) => (
                    <tr key={index}>
  {/* Batch Code */}
  <td>
    {editingBatch === index ? (
      <input
        value={editFormData?.batchCode || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, batchCode: e.target.value })
        }
        className="edit-input"
      />
    ) : (
      <span
        style={{
          cursor: "pointer",
          color: "#1e3a8a",
          fontWeight: 500,
          textDecoration: "underline",
        }}
        onClick={() => setSelectedBatch(batch)}
      >
        {batch.batchCode}
      </span>
    )}
  </td>
  
  {/* Batch Name */}
  <td>
    {editingBatch === index ? (
      <input
        value={editFormData?.batchName || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, batchName: e.target.value })
        }
        className="edit-input"
      />
    ) : (
      batch.batchName
    )}
  </td>

  {/* Session Date */}
  <td>
    {editingBatch === index ? (
      <input
        type="date"
        value={editFormData?.sessionDate || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, sessionDate: e.target.value })
        }
        className="edit-input"
      />
    ) : (
      batch.sessionDate
    )}
  </td>

  {/* Time */}
  <td>
    {editingBatch === index ? (
      <input
        type="time"
        value={editFormData?.time || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, time: e.target.value })
        }
        className="edit-input"
      />
    ) : (
      batch.time
    )}
  </td>

  {/* Status */}
  <td>
    {editingBatch === index ? (
      <select
        value={editFormData?.status || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, status: e.target.value })
        }
        className="edit-input"
      >
        <option>Completed</option>
        <option>In-progress</option>
        <option>Yet to Start</option>
      </select>
    ) : (
      <span className="status-badge">{batch.status}</span>
    )}
  </td>

  {/* Students count */}
  <td>{batch.students}</td>

  {/* Session Link */}
  <td>
    {editingBatch === index ? (
      <input
        value={editFormData?.sessionLink || ""}
        onChange={(e) =>
          setEditFormData({ ...editFormData!, sessionLink: e.target.value })
        }
        className="edit-input"
      />
    ) : (
      <a href={batch.sessionLink} className="session-link" target="_blank">
        Link
      </a>
    )}
  </td>

  {/* Action Buttons */}
  <td>
    {editingBatch === index ? (
      <div style={{ display: "flex", gap: "10px" }}>
        <button className="save-btn" onClick={() => handleSave(index)}>
          Save
        </button>
        <button className="cancel-btn" onClick={() => setEditingBatch(null)}>
          Cancel
        </button>
      </div>
    ) : (
      <div className="action-icons-wrapper">
        <button
          className="edit-icon-btn"
          title="Edit batch"
          onClick={() => {
            setEditingBatch(index);
            setEditFormData({ ...batch });
          }}
        >
          <Edit2 width="18" height="18" />
        </button>

        <button
          className="delete-icon-btn"
          title="Delete batch"
          onClick={() => {
            setBatchToDelete(index);
            setShowDeleteConfirm(true);
          }}
        >
          <Trash2 width="18" height="18" />
        </button>
      </div>
    )}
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
        {showDeleteConfirm && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 99999,
    }}
  >
    <div
      style={{
        width: "360px",
        background: "white",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        textAlign: "center",
        fontFamily: "Mada, sans-serif",
      }}
    >
      <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "16px" }}>
        Are you sure you want to delete this batch?
      </h3>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
        <button
          onClick={() => {
            if (batchToDelete !== null) {
              handleDeleteBatch(batchToDelete);
            }
            setShowDeleteConfirm(false);
          }}
          style={{
            width: "45%",
            padding: "10px 0",
            background: "#031D4F",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Yes
        </button>

        <button
          onClick={() => setShowDeleteConfirm(false)}
          style={{
            width: "45%",
            padding: "10px 0",
            background: "#e5e7eb",
            color: "#000",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          No
        </button>
      </div>
    </div>
  </div>
)}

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
interface BatchDetailsViewProps {
  batch: Batch;
  course: Course;
  openCreateAssignment: boolean;
  setOpenCreateAssignment: (value: boolean) => void;
}

const BatchDetailsView: React.FC<BatchDetailsViewProps> = ({
  batch,
  course,
  openCreateAssignment,
  setOpenCreateAssignment,
}) => {
  const [activeTab, setActiveTab] = useState("Assignments");
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(null);
  const [showPeoplePage, setShowPeoplePage] = useState(false);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedAssignmentDetail, setSelectedAssignmentDetail] = useState<Assignment | null>(null);

  // ⭐ REQUIRED — toggle Assignments <-> Review
  const [viewMode, setViewMode] = useState<"assignments" | "review">("assignments");

  // ⭐ Show All People view
  if (showPeoplePage) {
    return <ShowPeopleView onBack={() => setShowPeoplePage(false)} />;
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
          width: 1165px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin-bottom: 24px;
        }

        .course-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 0px 32px 0px 32px;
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
          gap: 8 px;
          min-width: auto;
          justify-content: flex-start;
        }

        .avatars-and-link {
          display: flex;
          gap: 16px;
          align-items: center;
          width: 100%;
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


        .avatar:hover {
          transform: scale(1.1);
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
          cursor: "pointer";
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
          width: 1165px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          margin-bottom: 24px;
        }
          .tabs-section {
          display: flex;
          gap: 200px; /* spacing like figma */
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 0;
          margin-bottom: 24px;
        }

        .tab-button {
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 500;
          padding: 14px 0;
          cursor: pointer;
          color: #6b7280; /* grey like figma */
          position: relative;
          transition: all 0.2s;
        }

        .tab-button.active {
          color: #000000; /* active tab black */
          font-weight: 600;
        }

        .tab-button.active::after {
          content: "";
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%; /* underline full width */
          height: 2px;
          background-color: #1e3a8a; /* figma blue underline */
        }

        .assignment-header-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          margin-top: 24px;
          padding: 0 8px;
        }
        .assignment-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 16px 16px 16px;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 0;
}

.assignment-header-titles {
  display: grid;
  grid-template-columns: 100px 220px 200px 200px 120px;
  text-align:center;
  align-items:center;
  font-weight: 600;
  font-size: 14px;
  color: #000000;
  gap: 20px;
}

.assignment-actions-icons {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-left: auto;
}

.assignment-icons {
  display: flex;
  gap: 18px;
  align-items: center;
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

        .assignment-actions {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .assignment-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0;
        }

        .assignment-table tr {
          display: grid;
          grid-template-columns: 100px 220px 200px 200px 120px;
          padding: 20px 16px;
          border-bottom: 1px solid #e5e7eb;
          gap: 20px;
          text-align:center;
          align-items: center;
        }

        .assignment-table tr:hover {
          background-color: #f9fafb;
        }

        .assignment-table td {
          padding: 0;
          font-size: 14px;
          color: #374151;
          font-weight: 500;
          text-align:center;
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
          .tab-button:nth-child(5) {
  display: none;
}

            .plain-status {
            font-size: 14px;
            font-weight: 600;
            color: white; /* keep white because background is dark */
          }`}</style>
      {/* ---------- TOP CARD (remains always) ---------- */}
      <div className="course-details-container">
        <div className="course-header-card">
          <div className="course-header-content">
            <div className="course-header-left">
              <h1 className="course-header-title">{course.title}</h1>
              <p style={{ fontSize: "14px", fontWeight: 600 }}>{batch.batchName}</p>
              <p style={{ fontSize: "14px", fontWeight: 600 }}>{batch.batchCode}</p>
            </div>

            <div className="course-header-right">
              <span className="plain-status">{batch.status}</span>

              <div className="instructors-avatars" style={{ marginTop: "8px" }}>
                {course.instructors?.map((inst) => (
                  <img key={inst.id} src={inst.avatar} className="avatar" alt="Instructor" />
                ))}
              </div>

              <a
                className="show-all-people"
                onClick={() => setShowPeoplePage(true)}
                style={{ marginTop: "6px" }}
              >
                Show all people
              </a>

              <div className="created-date-right" style={{ marginTop: "6px" }}>
                Session Date : {batch.sessionDate}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- MAIN BODY BOX ---------- */}
      <div className="batch-details-container">
        {/* ---------- TABS ---------- */}
        <div className="tabs-section">
          {["Assignments", "Mock Interviews", "Materials", "Feedback"].map((tab) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? "active" : ""}`}
              onClick={() => {
                setActiveTab(tab);
                setViewMode("assignments"); // reset when switching tabs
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
            {/* ICON ROW */}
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

            {/* HEADER ROW */}
            <div className="assignment-header-row">
              <div className="assignment-header-titles">
                <span>Sl No.</span>
                <span>Assignment</span>
                <span>Created Date</span>
                <span>Due Date</span>
                <span>Review</span>
              </div>
            </div>

            {/* TABLE */}
            <table className="assignment-table">
              <tbody>
                {assignments.length > 0 ? (
                  assignments.map((assignment, index) => (
                    <tr key={assignment.id}>
                      <td>{index + 1}</td>

                      <td className="assignment-title-cell">
                        <span 
                          className="assignment-title-underline"
                          onClick={() => setSelectedAssignmentDetail(assignment)}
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
                    <td colSpan={5} style={{ textAlign: "center", padding: "20px", color: "#9ca3af" }}>
                      No assignments yet. Create one to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </>
        ) : activeTab === "Mock Interviews" ? (
          <MockInterviews batchName={batch.batchName} batchCode={batch.batchCode} sessionDate={batch.sessionDate} />
        ) : activeTab === "Materials" ? (
          <Materials course={course} batch={batch} onBack={() => setActiveTab("Assignments")} />
        ) : (
          <FeedbackTab />
        )}
      </div>

      {/* ASSIGNMENT DETAIL MODAL */}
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
          }}
          onClick={() => setSelectedAssignmentDetail(null)}
        >
          <div
            style={{
              width: "700px",
              maxWidth: "95%",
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
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "24px", fontWeight: "600", color: "#001f5b", margin: 0 }}>
                Assignment Details
              </h2>
            </div>

            {/* Close Button */}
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

            {/* Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Title */}
              <div>
                <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                  Title
                </label>
                <div
                  style={{
                    padding: "10px 12px",
                    background: "#f9fafb",
                    border: "1px solid #d3d6e0",
                    borderRadius: "8px",
                    fontSize: "14px",
                    color: "#000000",
                  }}
                >
                  {selectedAssignmentDetail.title}
                </div>
              </div>

              {/* Created Date */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                    Created Date
                  </label>
                  <div
                    style={{
                      padding: "10px 12px",
                      background: "#f9fafb",
                      border: "1px solid #d3d6e0",
                      borderRadius: "8px",
                      fontSize: "14px",
                      color: "#000000",
                    }}
                  >
                    {selectedAssignmentDetail.createdDate}
                  </div>
                </div>

                {/* Due Date */}
                <div>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                    Due Date
                  </label>
                  <div
                    style={{
                      padding: "10px 12px",
                      background: "#f9fafb",
                      border: "1px solid #d3d6e0",
                      borderRadius: "8px",
                      fontSize: "14px",
                      color: "#000000",
                    }}
                  >
                    {selectedAssignmentDetail.dueDate}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "8px", display: "block" }}>
                  Description
                </label>
                <div
                  style={{
                    minHeight: "120px",
                    padding: "12px",
                    background: "#f9fafb",
                    border: "1px solid #d3d6e0",
                    borderRadius: "8px",
                    fontSize: "14px",
                    color: "#374151",
                    lineHeight: "1.6",
                  }}
                  dangerouslySetInnerHTML={{ __html: selectedAssignmentDetail.description }}
                />
              </div>

              {/* Attached Files */}
              {selectedAssignmentDetail.attachedFiles.length > 0 && (
                <div
                  style={{
                    border: "1px solid #d3d6e0",
                    borderRadius: "8px",
                    padding: "12px",
                    background: "#f9fafb",
                  }}
                >
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", marginBottom: "12px", display: "block" }}>
                    Attached Files ({selectedAssignmentDetail.attachedFiles.length})
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {selectedAssignmentDetail.attachedFiles.map((file, index) => (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "10px 12px",
                          background: "#ffffff",
                          borderRadius: "6px",
                          border: "1px solid #e5e7eb",
                        }}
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
                          style={{
                            padding: "6px 12px",
                            fontSize: "12px",
                            backgroundColor: "#001f5b",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontFamily: "inherit",
                            whiteSpace: "nowrap",
                          }}
                        >
                          View
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedAssignmentDetail(null)}
                style={{
                  width: "100%",
                  padding: "10px 0",
                  background: "#001f5b",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  marginTop: "8px",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL */}
      <CreateAssignmentModal 
        open={openCreateAssignment} 
        onClose={() => setOpenCreateAssignment(false)}
        onSubmit={(assignmentData) => {
          const newAssignment: Assignment = {
            id: assignments.length + 1,
            title: assignmentData.title,
            description: assignmentData.description,
            createdDate: assignmentData.createdDate,
            dueDate: assignmentData.dueDate,
            attachedFiles: assignmentData.attachedFiles,
          };
          setAssignments([...assignments, newAssignment]);
        }}
      />
    </div>
  );
};
export default MyCourses;
