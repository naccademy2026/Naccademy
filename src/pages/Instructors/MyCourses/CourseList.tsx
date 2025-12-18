import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { coursesData } from "../../../data/data";

const CoursesList = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px", backgroundColor: "#f9fafb" }}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

* { font-family: 'Mada', sans-serif; }

.my-courses-wrapper {
  width: 1165px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 32px;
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
}

.course-image {
  width: 210px;
  height: 140px;
  border-radius: 8px;
  object-fit: cover;
}

.course-title {
  font-size: 20px;
  font-weight: 600;
}

.course-date {
  font-size: 14px;
  color: #6b7280;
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
}
      `}</style>

      <div className="my-courses-wrapper">
        <h1 className="courses-title">My Courses</h1>

        <div className="courses-grid">
          {coursesData.map(course => (
            <div key={course.id} className="course-card">
              <img src={course.image} className="course-image" />

              <div>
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
