import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Trash2 } from "lucide-react";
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
    <div className="bg-gray-50 min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Mada', sans-serif;
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .my-courses-wrapper {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 1.5rem;
          font-family: 'Mada', sans-serif;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .courses-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          gap: 1rem;
          width: 100%;
        }

        .courses-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #000000;
          margin: 0;
          font-family: 'Mada', sans-serif;
          letter-spacing: -0.5px;
          flex: 1;
          min-width: 0;
        }

        .delete-button {
          min-width: 40px;
          min-height: 40px;
          border: none;
          background-color: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
          padding: 0.5rem;
          touch-action: manipulation;
        }

        .delete-button:hover {
          background-color: #f3f4f6;
        }

        .delete-button:active {
          background-color: #e5e7eb;
        }

        .courses-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          width: 100%;
        }

        .course-card {
          display: flex;
          flex-direction: row;
          gap: 1.25rem;
          padding: 1rem;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          transition: all 0.2s;
          cursor: pointer;
          align-items: flex-start;
          overflow: hidden;
          min-height: 140px;
        }

        .course-card:hover {
          border-color: #d1d5db;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .course-card:active {
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }

        .course-image {
          width: 140px;
          height: 100px;
          border-radius: 6px;
          object-fit: cover;
          flex-shrink: 0;
          display: block;
        }

        .course-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.75rem;
          min-width: 0;
          overflow: hidden;
        }

        .course-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          min-width: 0;
        }

        .course-meta {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          width: 100%;
          min-width: 0;
        }

        .course-meta-left {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          min-width: 0;
          flex: 1;
        }

        .course-code-label {
          font-size: 0.75rem;
          color: #6b7280;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-family: 'Mada', sans-serif;
          white-space: nowrap;
        }

        .course-date {
          font-size: 0.875rem;
          color: #6b7280;
          font-weight: 400;
          font-family: 'Mada', sans-serif;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .course-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #000000;
          margin: 0;
          font-family: 'Mada', sans-serif;
          word-wrap: break-word;
          overflow-wrap: break-word;
          line-height: 1.3;
        }

        .view-more-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #1e3a8a;
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 0.25rem 0;
          font-family: 'Mada', sans-serif;
          width: fit-content;
          touch-action: manipulation;
          min-height: 40px;
          align-items: center;
          flex-shrink: 0;
        }

        .view-more-link:hover {
          color: #1e40af;
          text-decoration: underline;
        }

        .view-more-link:active {
          transform: scale(0.98);
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1.5rem;
          color: #6b7280;
        }

        .empty-state-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          font-family: 'Mada', sans-serif;
        }

        .empty-state-text {
          font-size: 1rem;
          color: #6b7280;
          font-family: 'Mada', sans-serif;
        }

        /* Tablet Styles */
        @media (max-width: 1024px) {
          .my-courses-wrapper {
            padding: 1.25rem;
            border-radius: 8px;
          }

          .courses-header {
            margin-bottom: 1.25rem;
            gap: 0.75rem;
          }

          .courses-title {
            font-size: 1.5rem;
          }

          .delete-button {
            min-width: 36px;
            min-height: 36px;
          }

          .course-card {
            gap: 1rem;
            padding: 0.75rem;
            min-height: 120px;
          }

          .course-image {
            width: 120px;
            height: 85px;
          }

          .course-title {
            font-size: 1rem;
          }

          .view-more-link {
            font-size: 0.8125rem;
          }
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .my-courses-wrapper {
            padding: 1rem;
            border-radius: 6px;
          }

          .courses-header {
            margin-bottom: 1rem;
            gap: 0.5rem;
          }

          .courses-title {
            font-size: 1.25rem;
            font-weight: 700;
          }

          .delete-button {
            min-width: 32px;
            min-height: 32px;
            padding: 0.375rem;
          }

          .course-card {
            gap: 0.75rem;
            padding: 0.75rem;
            min-height: 110px;
            flex-direction: row;
          }

          .course-image {
            width: 110px;
            height: 80px;
            border-radius: 6px;
            flex-shrink: 0;
          }

          .course-content {
            gap: 0.5rem;
            flex: 1;
            min-width: 0;
          }

          .course-meta {
            gap: 0.75rem;
            flex-wrap: wrap;
          }

          .course-date {
            font-size: 0.8rem;
            align-self: flex-start;
          }

          .course-title {
            font-size: 0.95rem;
            line-height: 1.3;
            word-break: break-word;
          }

          .course-code-label {
            font-size: 0.7rem;
          }

          .view-more-link {
            font-size: 0.75rem;
            gap: 0.375rem;
            min-height: 36px;
          }

          .view-more-link svg {
            width: 14px;
            height: 14px;
          }
        }

        /* Extra small devices */
        @media (max-width: 640px) {
          .my-courses-wrapper {
            padding: 0.75rem;
          }

          .courses-header {
            margin-bottom: 0.75rem;
            gap: 0.5rem;
          }

          .courses-title {
            font-size: 1.125rem;
            font-weight: 600;
          }

          .delete-button {
            min-width: 32px;
            min-height: 32px;
          }

          .course-card {
            gap: 0.5rem;
            padding: 0.5rem;
            min-height: 100px;
          }

          .course-image {
            width: 100px;
            height: 75px;
          }

          .course-content {
            gap: 0.375rem;
          }

          .course-meta {
            flex-direction: column;
            gap: 0.25rem;
          }

          .course-meta-left {
            width: 100%;
          }

          .course-date {
            font-size: 0.75rem;
            align-self: flex-start;
          }

          .course-title {
            font-size: 0.875rem;
            line-height: 1.2;
          }

          .course-code-label {
            font-size: 0.65rem;
          }

          .view-more-link {
            font-size: 0.7rem;
            gap: 0.25rem;
            min-height: 32px;
          }

          .view-more-link svg {
            width: 12px;
            height: 12px;
          }

          .empty-state {
            padding: 2rem 1rem;
          }
        }
      `}</style>

      <div className="my-courses-wrapper">
        <div className="courses-header">
          <h1 className="courses-title">My Courses</h1>
          <button
            className="delete-button"
            title="Delete course"
            aria-label="Delete course"
          >
            <Trash2 size={20} className="text-gray-700" />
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
                  loading="lazy"
                />

                <div className="course-content">
                  <div className="course-info">
                    <div className="course-meta">
                      <div className="course-meta-left">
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
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-state-title">No Courses Yet</p>
            <p className="empty-state-text">
              You haven't created any courses yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCoursesPage;