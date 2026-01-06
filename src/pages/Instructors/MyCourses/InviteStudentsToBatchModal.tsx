import React, { useState, useEffect } from "react";
import { X, Search as SearchIcon } from "lucide-react";
import { studentsData } from "../../../data/data";

interface Student {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface InviteStudentsToBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendRequest: (selectedStudents: Student[]) => void;
  batchId?: string;
  courseId?: string;
}

const InviteStudentsToBatchModal: React.FC<InviteStudentsToBatchModalProps> = ({
  isOpen,
  onClose,
  onSendRequest,
  batchId,
  courseId,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Student[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);
  const [loading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sendingRequest, setSendingRequest] = useState(false);

  // Search for students by email
  useEffect(() => {
    const searchStudents = () => {
      if (searchQuery.trim() === "") {
        setSearchResults([]);
        return;
      }

      // Filter static student data by email or name
      const query = searchQuery.toLowerCase();
      const filtered = studentsData.filter(
        (student) =>
          student.email.toLowerCase().includes(query) ||
          student.name.toLowerCase().includes(query)
      );

      setSearchResults(filtered);
    };

    const debounceTimer = setTimeout(searchStudents, 500);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const handleAddStudent = (student: Student) => {
    // Check if student is already selected
    const isAlreadySelected = selectedStudents.some((s) => s._id === student._id);

    if (!isAlreadySelected) {
      setSelectedStudents([...selectedStudents, student]);
    }
  };

  const handleRemoveStudent = (studentId: string) => {
    setSelectedStudents(selectedStudents.filter((s) => s._id !== studentId));
  };

  const handleSendRequest = async () => {
    try {
      setSendingRequest(true);
      setError(null);

      const token = localStorage.getItem("token");

      const payload = {
        batchId,
        courseId,
        studentIds: selectedStudents.map((s) => s._id),
      };

      const response = await fetch(
        "https://enquiry-node.vercel.app/api/batches/invite-students",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to send invites (Status: ${response.status})`);
      }

      console.log("Invites sent successfully");
      onSendRequest(selectedStudents);
      onClose();
    } catch (err) {
      console.error("Error sending invites:", err);
      setError(err instanceof Error ? err.message : "Failed to send invites");
    } finally {
      setSendingRequest(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .invite-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1001;
          font-family: 'Mada', sans-serif;
          padding: 16px;
        }

        .invite-modal-content {
          background: white;
          border-radius: 12px;
          width: 100%;
          max-width: 600px;
          max-height: 80vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
        }

        .invite-modal-header {
          padding: 24px 20px 20px 20px;
          border-bottom: 1px solid #e5e7eb;
          position: relative;
          text-align: center;
        }

        .invite-modal-title {
          font-size: 20px;
          font-weight: 600;
          color: #031D4F;
          margin: 0;
          font-family: 'Mada', sans-serif;
          padding-right: 32px;
        }

        .invite-close-button {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          transition: color 0.2s;
        }

        .invite-close-button:hover {
          color: #000000;
        }

        .invite-modal-body {
          padding: 24px 20px;
          flex: 1;
          overflow-y: auto;
        }

        .invite-error-message {
          background-color: #fee2e2;
          border: 1px solid #fca5a5;
          color: #dc2626;
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 14px;
          margin-bottom: 16px;
          font-family: 'Mada', sans-serif;
        }

        .search-section {
          margin-bottom: 24px;
        }

        .search-input-container {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .search-input-field {
          flex: 1;
          padding: 12px 16px 12px 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Mada', sans-serif;
          color: #374151;
          background-color: #f9fafb;
          transition: all 0.2s;
        }

        .search-input-field:focus {
          outline: none;
          border-color: #1e3a8a;
          background-color: #ffffff;
        }

        .search-input-field::placeholder {
          color: #9ca3af;
        }

        .search-icon-wrapper {
          position: absolute;
          left: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
          pointer-events: none;
        }

        .search-results-section {
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .search-results-list {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          max-height: 300px;
          overflow-y: auto;
          background-color: #f9fafb;
        }

        .search-result-item {
          padding: 12px 16px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .search-result-item:last-child {
          border-bottom: none;
        }

        .search-result-item:hover {
          background-color: #f0f1f3;
        }

        .student-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .student-name {
          font-weight: 600;
          color: #0f172a;
          font-size: 14px;
        }

        .student-email {
          font-size: 12px;
          color: #6b7280;
        }

        .add-btn {
          padding: 8px 12px;
          background-color: #031D4F;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          font-family: 'Mada', sans-serif;
          transition: background-color 0.2s;
        }

        .add-btn:hover {
          background-color: #1e3a8a;
        }

        .add-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .no-results-message {
          padding: 20px;
          text-align: center;
          color: #6b7280;
          font-size: 14px;
        }

        .selected-students-section {
          margin-bottom: 24px;
        }

        .selected-students-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .selected-student-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          background-color: #e0e7ff;
          border: 1px solid #c7d2fe;
          border-radius: 8px;
        }

        .selected-student-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .selected-student-name {
          font-weight: 600;
          color: #1e3a8a;
          font-size: 14px;
        }

        .selected-student-email {
          font-size: 12px;
          color: #3730a3;
        }

        .remove-btn {
          padding: 6px 10px;
          background-color: #dc2626;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          font-family: 'Mada', sans-serif;
          transition: background-color 0.2s;
        }

        .remove-btn:hover {
          background-color: #b91c1c;
        }

        .invite-modal-footer {
          padding: 20px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          background-color: #f9fafb;
        }

        .invite-btn {
          padding: 0px;
          border-radius: 32px;
          font-size: 16px;
          font-weight: 500;
          font-family: 'Mada', sans-serif;
          cursor: pointer;
          transition: all 0.2s;
          min-width: 120px;
          height: 40px;
          flex: 1;
          max-width: 200px;
        }

        .invite-btn-cancel {
          background-color: #ffffff;
          color: #031D4F;
          border: 2px solid #031D4F;
        }

        .invite-btn-cancel:hover {
          background-color: #f9fafb;
        }

        .invite-btn-send {
          background-color: #031D4F;
          color: #ffffff;
          border: 2px solid #031D4F;
        }

        .invite-btn-send:hover {
          background-color: #1e3a8a;
          border-color: #1e3a8a;
        }

        .invite-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 640px) {
          .invite-modal-header {
            padding: 16px 16px 12px 16px;
          }

          .invite-modal-title {
            font-size: 18px;
            padding-right: 32px;
          }

          .invite-close-button {
            right: 16px;
          }

          .invite-modal-body {
            padding: 16px;
          }

          .invite-modal-footer {
            padding: 16px;
            gap: 8px;
            flex-direction: column;
          }

          .invite-btn {
            min-width: 100%;
            max-width: 100%;
            height: 36px;
            font-size: 14px;
          }
        }
      `}</style>

      <div className="invite-modal-overlay" onClick={onClose}>
        <div className="invite-modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="invite-modal-header">
            <h2 className="invite-modal-title">Invite Students to Batch</h2>
            <button className="invite-close-button" onClick={onClose}>
              <X width="24" height="24" />
            </button>
          </div>

          <div className="invite-modal-body">
            {error && <div className="invite-error-message">{error}</div>}

            {/* Search Section */}
            <div className="search-section">
              <div className="search-input-container">
                <div className="search-icon-wrapper">
                  <SearchIcon size={16} />
                </div>
                <input
                  type="text"
                  className="search-input-field"
                  placeholder="Search by email ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Search Results Section */}
            {searchQuery.trim() && (
              <div className="search-results-section">
                <h3 className="section-title">Search Results</h3>
                {loading ? (
                  <div className="no-results-message">Searching...</div>
                ) : searchResults.length > 0 ? (
                  <div className="search-results-list">
                    {searchResults.map((student) => (
                      <div key={student._id} className="search-result-item">
                        <div className="student-info">
                          <div className="student-name">{student.name || "N/A"}</div>
                          <div className="student-email">{student.email}</div>
                        </div>
                        <button
                          className="add-btn"
                          onClick={() => handleAddStudent(student)}
                          disabled={selectedStudents.some((s) => s._id === student._id)}
                        >
                          {selectedStudents.some((s) => s._id === student._id)
                            ? "Added"
                            : "Add"}
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-results-message">No students found</div>
                )}
              </div>
            )}

            {/* Selected Students Section */}
            {selectedStudents.length > 0 && (
              <div className="selected-students-section">
                <h3 className="section-title">
                  Selected Students ({selectedStudents.length})
                </h3>
                <div className="selected-students-list">
                  {selectedStudents.map((student) => (
                    <div key={student._id} className="selected-student-item">
                      <div className="selected-student-info">
                        <div className="selected-student-name">{student.name}</div>
                        <div className="selected-student-email">{student.email}</div>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveStudent(student._id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="invite-modal-footer">
            <button
              className="invite-btn invite-btn-cancel"
              onClick={onClose}
              disabled={sendingRequest}
            >
              Cancel
            </button>
            <button
              className="invite-btn invite-btn-send"
              onClick={handleSendRequest}
              disabled={selectedStudents.length === 0 || sendingRequest}
            >
              {sendingRequest ? "Sending..." : "Send Request"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default InviteStudentsToBatchModal;
