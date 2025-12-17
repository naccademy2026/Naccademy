import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { coursesData } from "../../../data/data";

interface Course {
  id: string | number;
  courseCode: string;
  title: string;
  date: string;
  image: string;
}

const MyCoursesPage: React.FC = () => {
  const navigate = useNavigate();

  const handleViewMore = (course: Course) => {
  navigate(`/instructor/course/${course.id}`, {
    state: { course },
  });
};


  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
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
      `}</style>

      <div className="my-courses-wrapper">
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
                    <ChevronRight style={{ width: "16px", height: "16px" }} />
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

export default MyCoursesPage;