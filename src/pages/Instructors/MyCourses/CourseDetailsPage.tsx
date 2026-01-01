import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { Edit2, Trash2, Search } from "lucide-react";
import { coursesData } from "../../../data/data";
import CreateBatchModal from "./CreateBatchModal";
import FilterIcon from '../../../assets/icons/state_Filter.svg';
import PlusIcon from '../../../assets/icons/state_Plusicon.svg';
import CopyIcon from '../../../assets/icons/state_Copyicon.svg';
// Mock data for demonstration
const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get course from URL parameter, fallback to first course
  const course = courseId ? coursesData.find((c: any) => c.id === parseInt(courseId)) || coursesData[0] : coursesData[0];
  const [batches, setBatches] = useState((course?.batches) || []);
  const [showCreateBatchModal, setShowCreateBatchModal] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string | null>(null);
  const [selectedBatchCode, setSelectedBatchCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [batchToDelete, setBatchToDelete] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [batchToEdit, setBatchToEdit] = useState<any>(null);

  // Apply filter from navigation state
  useEffect(() => {
    if (location.state?.statusFilter) {
      // Map the filter values to match the filter options
      let filterValue = location.state.statusFilter;
      if (filterValue === 'in-progress') {
        filterValue = 'In-progress';
      } else if (filterValue === 'yet to start') {
        filterValue = 'Yet to Start';
      }
      setSelectedStatusFilter(filterValue);
    }
    
    // If batchCode is provided in state, set it
    if (location.state?.batchCode) {
      setSelectedBatchCode(location.state.batchCode);
    }
  }, [location.state]);

  const handleDeleteBatch = (index: number) => {
    setBatches(batches.filter((_: any, i: number) => i !== index));
  };

  const handleCancelEdit = () => {
    setShowEditModal(false);
    setBatchToEdit(null);
  };

  const handleUpdateBatch = (batchData: any) => {
    if (batchToEdit !== null && typeof batchToEdit === 'object') {
      // Merge all data, preserving students and including all other fields from batchData
      const originalBatch = batchToEdit;
      const preservedBatchData = {
        ...originalBatch,
        ...batchData,
        students: batchData.students || originalBatch?.students
      };
      
      // Find the index of the batch being edited
      const batchIndex = batches.findIndex((b: any) => b.batchCode === originalBatch.batchCode);
      
      // Remove the updated batch from its current position and add it to the beginning
      const filteredBatches = batches.filter((_: any, i: number) => i !== batchIndex);
      const updatedBatches = [preservedBatchData, ...filteredBatches];
      
      setBatches(updatedBatches);
    }
    setShowEditModal(false);
    setBatchToEdit(null);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return { bg: '#d1fae5', color: '#065f46' };
      case 'in-progress':
        return { bg: '#dbeafe', color: '#1e40af' };
      case 'yet to start':
        return { bg: '#fef3c7', color: '#92400e' };
      default:
        return { bg: '#f3f4f6', color: '#374151' };
    }
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        .course-details-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin: 0 auto;
        }

        .course-details-container {
          width: 100%;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
        }

        .course-header-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border-radius: 16px;
          padding: 32px;
          color: white;
          width: 100%;
          min-height: 175px;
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
          flex-direction: column;
          gap: 24px;
          flex: 1;
        }

        .course-header-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }

        .course-header-title {
          font-size: 32px;
          font-weight: 700;
          margin: 0 0 16px 0;
          line-height: 1.2;
          font-family: 'Mada', sans-serif;
        }

        .course-code-label {
          font-size: 13px;
          font-weight: 600;
          opacity: 0.85;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0;
          font-family: 'Mada', sans-serif;
        }

        .course-header-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 16px;
          min-width: auto;
        }

        .avatars-and-link {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-end;
        }

        .instructors-avatars {
          display: flex;
          gap: 4px;
          justify-content: flex-end;
          align-items: center;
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
          font-family: 'Mada', sans-serif;
          background: none;
          border: none;
          padding: 0;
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
          padding: 16px 20px;
          margin-bottom: 24px;
          width: 100%;
        }

        .search-filter-wrapper {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }

        .search-input-wrapper {
          flex: 1;
          position: relative;
          min-width: 200px;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px 12px 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-family: 'Mada', sans-serif;
          font-size: 14px;
          color: #000000;
          background-color: #f9fafb;
          height: 43px;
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
          padding: 24px;
          width: 100%;
          overflow: hidden;
        }

        .batch-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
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
          border: 1px solid #e5e7eb;
          background-color: white;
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
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          -webkit-overflow-scrolling: touch;
          width: 100%;
        }

        .batches-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 800px;
        }

        .table-header {
          background-color: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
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
          justify-content: center;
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

        .filter-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 8px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          width: 180px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          z-index: 9999;
        }

        .filter-option {
          padding: 12px 16px;
          cursor: pointer;
          transition: background 0.2s;
          font-size: 14px;
          font-family: 'Mada', sans-serif;
        }

        .filter-option:hover {
          background-color: #f3f4f6;
        }

        .filter-option.reset {
          color: #dc2626;
        }

        /* Responsive adjustments - keeping card layout intact */
        @media (max-width: 1024px) {
          .course-header-card {
            padding: 24px;
          }

          .course-header-title {
            font-size: 26px;
          }

          .course-header-content {
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .course-details-wrapper {
            padding: 0;
          }

          .course-details-container {
            padding: 12px;
          }

          .course-header-card {
            padding: 16px;
            min-height: 140px;
          }

          .course-header-content {
            gap: 16px;
          }

          .course-header-title {
            font-size: 20px;
            margin-bottom: 8px;
          }

          .course-code-label {
            font-size: 11px;
          }

          .avatar {
            width: 28px;
            height: 28px;
          }

          .show-all-people {
            font-size: 11px;
          }

          .created-date-right {
            font-size: 11px;
          }

          .search-filter-section {
            padding: 12px 16px;
          }

          .search-filter-wrapper {
            flex-direction: column;
            align-items: stretch;
          }

          .search-input-wrapper {
            width: 100%;
          }

          .batch-actions {
            justify-content: flex-start;
            width: 100%;
          }

          .batch-section {
            padding: 16px;
          }

          .batch-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .course-header-card {
            padding: 12px;
            min-height: 120px;
          }

          .course-header-content {
            gap: 12px;
          }

          .course-header-title {
            font-size: 16px;
            margin-bottom: 6px;
            line-height: 1.3;
          }

          .course-code-label {
            font-size: 10px;
            letter-spacing: 0.5px;
          }

          .avatar {
            width: 24px;
            height: 24px;
          }

          .show-all-people {
            font-size: 10px;
          }

          .created-date-right {
            font-size: 10px;
          }

          .course-header-right {
            gap: 8px;
          }

          .avatars-and-link {
            gap: 4px;
          }

          .batch-title {
            font-size: 16px;
          }

          .action-button {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 360px) {
          .course-header-title {
            font-size: 14px;
          }

          .course-code-label {
            font-size: 9px;
          }

          .avatar {
            width: 20px;
            height: 20px;
          }

          .show-all-people,
          .created-date-right {
            font-size: 9px;
          }
        }
      `}</style>

      <div className="course-details-wrapper">
        <div className="course-details-container">
          <div className="course-header-card">
            <div className="course-header-content">
              <div className="course-header-left">
                <div className="course-header-info">
                  <h1 className="course-header-title">{course.title}</h1>
                  <p className="course-code-label">{course.courseCode}</p>
                </div>
              </div>

              <div className="course-header-right">
                <div className="avatars-and-link">
                  <div className="instructors-avatars">
                    {course.instructors?.map((instructor: any) => (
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
                    onClick={() => navigate(`/instructor/course/${course.id}/people`)}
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
              <Search className="search-icon" size={16} />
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
                <img src={PlusIcon} alt="Plus" style={{ width: "20px", height: "20px" }} />
              </button>
              <button className="action-button">
                <img src={CopyIcon} alt="Copy" style={{ width: "20px", height: "20px" }} />
              </button>
              <div style={{ position: "relative" }}>
                <button className="action-button" onClick={() => setShowFilterDropdown(prev => !prev)}>
                  <img src={FilterIcon} alt="Filter" style={{ width: "20px", height: "20px" }} />
                </button>
                {showFilterDropdown && (
                  <div className="filter-dropdown">
                    <div className="filter-option" onClick={() => { setSelectedStatusFilter("Completed" as string); setShowFilterDropdown(false); }}>
                      Completed
                    </div>
                    <div className="filter-option" onClick={() => { setSelectedStatusFilter("In-progress" as string); setShowFilterDropdown(false); }}>
                      In-progress
                    </div>
                    <div className="filter-option" onClick={() => { setSelectedStatusFilter("Yet to Start" as string); setShowFilterDropdown(false); }}>
                      Yet to Start
                    </div>
                    <div className="filter-option reset" onClick={() => { setSelectedStatusFilter(null); setShowFilterDropdown(false); }}>
                      Reset
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="batch-section">
          <div className="batch-header">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h2 className="batch-title">Batches</h2>
              {selectedStatusFilter && (
                <span style={{ background: "#e0e7ff", color: "#1e3a8a", padding: "4px 10px", borderRadius: "6px", fontSize: "12px" }}>
                  Filter: {selectedStatusFilter}
                </span>
              )}
            </div>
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
                    <th>Status</th>
                    <th>No. of Students</th>
                    <th>Session Link</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {batches
                    .filter((batch: any) => {
                      // Filter by specific batch code if provided from navigation
                      if (selectedBatchCode && batch.batchCode !== selectedBatchCode) return false;
                      if (selectedStatusFilter && batch.status.toLowerCase() !== selectedStatusFilter.toLowerCase()) return false;
                      if (searchQuery.trim() !== "") return batch.batchName.toLowerCase().includes(searchQuery.toLowerCase()) || batch.batchCode.toLowerCase().includes(searchQuery.toLowerCase());
                      return true;
                    })
                    .map((batch: any, index: number) => {
                      const statusColors = getStatusColor(batch.status);
                      return (
                        <tr key={index}>
                          <td>
                            <span 
                              style={{ cursor: "pointer", color: "#1e3a8a", fontWeight: 500, textDecoration: "underline" }}
                              onClick={() => navigate(`/instructor/course/${course.id}/batch/${batch.batchCode}`, { state: { batch, course } })}
                            >
                              {batch.batchCode}
                            </span>
                          </td>
                          <td>{batch.batchName}</td>
                          <td>{batch.sessionDate}</td>
                          <td>{batch.time}</td>
                          <td>
                            <span className="status-badge" style={{ backgroundColor: statusColors.bg, color: statusColors.color }}>
                              {batch.status}
                            </span>
                          </td>
                          <td>{batch.students}</td>
                          <td>
                            <a href={batch.sessionLink} className="session-link" target="_blank" rel="noreferrer">
                              Link
                            </a>
                          </td>
                          <td>
                            <div className="action-icons-wrapper">
                              <button className="edit-icon-btn" onClick={() => { setBatchToEdit(batch); setShowEditModal(true); }}>
                                <Edit2 size={18} />
                              </button>
                              <button className="delete-icon-btn" onClick={() => { setBatchToDelete(index); setShowDeleteConfirm(true); }}>
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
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
          <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 99999, padding: "20px" }}>
            <div style={{ width: "100%", maxWidth: "360px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", textAlign: "center" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "16px", fontFamily: "'Mada', sans-serif" }}>
                Are you sure you want to delete this batch?
              </h3>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", gap: "12px" }}>
                <button 
                  onClick={() => { 
                    if (batchToDelete !== null) handleDeleteBatch(batchToDelete); 
                    setShowDeleteConfirm(false); 
                  }} 
                  style={{ flex: 1, padding: "10px 0", background: "#031D4F", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontFamily: "'Mada', sans-serif" }}
                >
                  Yes
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(false)} 
                  style={{ flex: 1, padding: "10px 0", background: "#e5e7eb", color: "#000", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontFamily: "'Mada', sans-serif" }}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {showCreateBatchModal && (
        <CreateBatchModal
          isOpen={showCreateBatchModal}
          onClose={() => setShowCreateBatchModal(false)}
          onSubmit={(batchData: any) => {
            setBatches(prev => [...(prev || []), batchData]);
            setShowCreateBatchModal(false);
          }}
          initialData={null}
          isEditMode={false}
        />
      )}
      <CreateBatchModal
        isOpen={showEditModal}
        onClose={handleCancelEdit}
        onSubmit={handleUpdateBatch}
        initialData={typeof batchToEdit === 'object' ? batchToEdit : null}
        isEditMode={true}
      />

    </div>
  );
};

export default CourseDetailsPage;