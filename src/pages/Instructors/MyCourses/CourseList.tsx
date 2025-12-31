import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { coursesData } from "../../../data/data";

const CoursesList = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

* { font-family: 'Mada', sans-serif; }

.my-courses-wrapper {
  max-width: 1165px;
  width: 100%;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 32px;
  margin: 0 auto;
  box-sizing: border-box;
}

.courses-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 28px;
}

.courses-grid {
  display: grid;
  gap: 24px;
}

.course-card {
  display: flex;
  gap: 24px;
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  transition: box-shadow 0.2s;
}

.course-card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.course-image {
  width: 210px;
  height: 140px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.course-content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.course-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.course-date {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 12px;
}

.view-more-link {
  margin-top: 12px;
  background: none;
  border: none;
  color: #1e3a8a;
  text-decoration: underline;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  font-size: 14px;
  font-weight: 500;
}

.view-more-link:hover {
  color: #1e40af;
}

/* Tablet styles */
@media (max-width: 1024px) {
  .my-courses-wrapper {
    padding: 24px;
  }
  
  .courses-title {
    font-size: 28px;
  }
  
  .course-image {
    width: 180px;
    height: 120px;
  }
  
  .course-title {
    font-size: 18px;
  }
}

/* Mobile styles */
@media (max-width: 768px) {
  .my-courses-wrapper {
    padding: 20px;
  }
  
  .courses-title {
    font-size: 24px;
    margin-bottom: 20px;
  }
  
  .course-card {
    flex-direction: column;
    gap: 16px;
    padding: 16px;
  }
  
  .course-image {
    width: 100%;
    height: 180px;
  }
  
  .course-title {
    font-size: 18px;
  }
  
  .course-date {
    font-size: 13px;
  }
}

/* Small mobile styles */
@media (max-width: 480px) {
  .my-courses-wrapper {
    padding: 16px;
    border-radius: 8px;
  }
  
  .courses-title {
    font-size: 20px;
    margin-bottom: 16px;
  }
  
  .course-card {
    padding: 12px;
    gap: 12px;
  }
  
  .course-image {
    height: 150px;
  }
  
  .course-title {
    font-size: 16px;
  }
  
  .course-date {
    font-size: 12px;
  }
  
  .view-more-link {
    font-size: 13px;
  }
}
      `}</style>

      <div className="my-courses-wrapper">
        <h1 className="courses-title">My Courses</h1>

        <div className="courses-grid">
          {coursesData.map(course => (
            <div key={course.id} className="course-card">
              <img src={course.image} className="course-image" alt={course.title} />

              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <span className="course-date">{course.date}</span>

                <button
                  className="view-more-link"
                  onClick={() =>
                    navigate(`/instructor/courses/${course.id}`)
                  }
                >
                  View more <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesList;