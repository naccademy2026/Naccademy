import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Edit2, Trash2 } from "lucide-react";
import { coursesData } from "../../../data/data";
import CreateBatchModal from "./CreateBatchModal";
import FilterIcon from '../../../assets/icons/state_Filter.svg';
import PlusIcon from '../../../assets/icons/state_Plusicon.svg';
import CopyIcon from '../../../assets/icons/state_Copyicon.svg';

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

const CourseDetailsPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [showCreateBatchModal, setShowCreateBatchModal] = useState(false);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [batchToDelete, setBatchToDelete] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [batchToEdit, setBatchToEdit] = useState<Batch | null>(null);
  const [editingBatchIndex, setEditingBatchIndex] = useState<number | null>(null);

  useEffect(() => {
    // First try to get course from location state
    if (location.state && (location.state as any).course) {
      const stateCourse = (location.state as any).course;
      setCourse(stateCourse);
      setBatches(stateCourse.batches || []);
    } else {
      // Fallback to finding from coursesData
      const foundCourse = coursesData.find(c => c.id.toString() === courseId);
      if (foundCourse) {
        setCourse(foundCourse);
        setBatches(foundCourse.batches || []);
      }
    }

    if (location.state && (location.state as any).statusFilter) {
      setSelectedStatusFilter((location.state as any).statusFilter);
    }
  }, [courseId, location.state]);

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

  const handleEditBatch = (batch: Batch, index: number) => {
    setBatchToEdit(batch);
    setEditingBatchIndex(index);
    setShowEditModal(true);
  };

  const handleUpdateBatch = (batchData: any) => {
    if (editingBatchIndex !== null) {
      const updatedBatch = {
        batchCode: batchData.batchCode,
        batchName: batchData.batchName,
        sessionDate: batchData.sessionDate,
        time: batchData.sessionTime,
        status: batchData.status === "Status" ? "Yet to Start" : batchData.status,
        students: batchData.students || batches[editingBatchIndex].students,
        sessionLink: batchData.sessionLink,
      };
      
      // Remove the batch from its current position
      const updatedBatches = batches.filter((_, i) => i !== editingBatchIndex);
      
      // Add the updated batch to the beginning of the list
      setBatches([updatedBatch, ...updatedBatches]);
      
      setShowEditModal(false);
      setBatchToEdit(null);
      setEditingBatchIndex(null);
    }
  };

  const handleCancelEdit = () => {
    setShowEditModal(false);
    setBatchToEdit(null);
    setEditingBatchIndex(null);
  };

  const handleBatchClick = (batch: Batch) => {
    navigate(`/instructor/course/${courseId}/batch/${batch.batchCode}`, { state: { batch, course } });
  };

  if (!course) {
    return <div>Loading...</div>;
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
          margin: 0;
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

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
          min-width: auto;
          margin-right: -425px;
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
          background: none;
          border: none;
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
          height: 67px;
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
          width: 258px;
          padding: 12px 16px 12px 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-family: 'Mada', sans-serif;
          font-size: 14px;
          color: #000000;
          background-color: #f9fafb;
          height: 37px;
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
          align-items: center;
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
          text-align: center;
        }

        .table-body td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
          font-size: 14px;
          color: #374151;
          white-space: nowrap;
          text-align: center;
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

        .edit-icon-btn, .delete-icon-btn {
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

        .delete-icon-btn:hover {
          color: #dc2626;
          transform: scale(1.1);
        }

        .action-icons-wrapper {
          display: flex;
          gap: 12px;
          align-items: center;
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

        .empty-message {
          text-align: center;
          padding: 40px;
          color: #6b7280;
        }
      `}</style>

      <div className="course-details-wrapper">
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
                    {course.instructors?.map((instructor) => (
                      <img
                        key={instructor.id}
                        src={instructor.avatar}
                        alt="Instructor"
                        className="avatar"
                      />
                    ))}
                  </div>
                  <button 
                    className="show-all-people"
                    onClick={() => navigate(`/instructor/course/${courseId}/people`)}
                  >
                    Show all people
                  </button>
                </div>
                <div className="created-date-right">
                  Created Date : {course.date}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="search-filter-section">
          <div className="search-filter-wrapper">
            <div className="search-input-wrapper">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Search batch"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="batch-actions">
              <button className="action-button" onClick={() => setShowCreateBatchModal(true)}>
                <img src={PlusIcon} alt="Add" width="20" height="20" />
              </button>
              <button className="action-button">
                <img src={CopyIcon} alt="Copy" width="20" height="20" />
              </button>
              <div style={{ position: "relative" }}>
                <button className="action-button" onClick={() => setShowFilterDropdown(prev => !prev)}>
                  <img src={FilterIcon} alt="Filter" width="20" height="20" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="batch-section">
          <div className="batch-header">
            <h2 className="batch-title">Batches</h2>
            {selectedStatusFilter && (
              <span style={{ background: "#e0e7ff", color: "#1e3a8a", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", marginLeft: "10px" }}>
                Filter: {selectedStatusFilter}
              </span>
            )}
          </div>

          {batches && batches.length > 0 ? (
            <div className="table-wrapper">
              <table className="batches-table">
                <thead className="table-header">
                  <tr>
                    <th>Batch Code</th>
                    <th>Batch Name</th>
                    <th>Session Date</th>
                    <th>Time</th>
                    <th style={{ position: "relative" }}>
                      Status
                      {showFilterDropdown && (
                        <div style={{ position: "absolute", top: "-0%", left: "0", background: "white", border: "1px solid #e5e7eb", borderRadius: "8px", width: "180px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", zIndex: 9999 }}>
                          <div className="hover:bg-gray-100 cursor-pointer px-4 py-2" onClick={() => { setSelectedStatusFilter("Completed"); setShowFilterDropdown(false); }}>Completed</div>
                          <div className="hover:bg-gray-100 cursor-pointer px-4 py-2" onClick={() => { setSelectedStatusFilter("In-progress"); setShowFilterDropdown(false); }}>In-progress</div>
                          <div className="hover:bg-gray-100 cursor-pointer px-4 py-2" onClick={() => { setSelectedStatusFilter("Yet to Start"); setShowFilterDropdown(false); }}>Yet to Start</div>
                          <div className="hover:bg-gray-100 cursor-pointer px-4 py-2 text-red-500" onClick={() => { setSelectedStatusFilter(null); setShowFilterDropdown(false); }}>Reset</div>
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
                      if (selectedStatusFilter && batch.status.toLowerCase() !== selectedStatusFilter.toLowerCase()) return false;
                      if (searchQuery.trim() !== "") return batch.batchName.toLowerCase().includes(searchQuery.toLowerCase()) || batch.batchCode.toLowerCase().includes(searchQuery.toLowerCase());
                      return true;
                    })
                    .map((batch, index) => (
                      <tr key={index}>
                        <td>
                          <span style={{ cursor: "pointer", color: "#1e3a8a", fontWeight: 500, textDecoration: "underline" }} onClick={() => handleBatchClick(batch)}>
                            {batch.batchCode}
                          </span>
                        </td>
                        <td>{batch.batchName}</td>
                        <td>{batch.sessionDate}</td>
                        <td>{batch.time}</td>
                        <td><span className="status-badge">{batch.status}</span></td>
                        <td>{batch.students}</td>
                        <td><a href={batch.sessionLink} className="session-link" target="_blank" rel="noreferrer">Link</a></td>
                        <td>
                          <div className="action-icons-wrapper">
                            <button className="edit-icon-btn" onClick={() => handleEditBatch(batch, index)}>
                              <Edit2 width="18" height="18" />
                            </button>
                            <button className="delete-icon-btn" onClick={() => { setBatchToDelete(index); setShowDeleteConfirm(true); }}>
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

        {showDeleteConfirm && (
          <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99999 }}>
            <div style={{ width: "360px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", textAlign: "center" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "16px" }}>Are you sure you want to delete this batch?</h3>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
                <button onClick={() => { if (batchToDelete !== null) handleDeleteBatch(batchToDelete); setShowDeleteConfirm(false); }} style={{ width: "45%", padding: "10px 0", background: "#031D4F", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>Yes</button>
                <button onClick={() => setShowDeleteConfirm(false)} style={{ width: "45%", padding: "10px 0", background: "#e5e7eb", color: "#000", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>No</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <CreateBatchModal
        isOpen={showCreateBatchModal}
        onClose={() => setShowCreateBatchModal(false)}
        onSubmit={handleCreateBatch}
      />

      <CreateBatchModal
        isOpen={showEditModal}
        onClose={handleCancelEdit}
        onSubmit={handleUpdateBatch}
        initialData={batchToEdit}
        isEditMode={true}
      />
    </div>
  );
};

export default CourseDetailsPage;