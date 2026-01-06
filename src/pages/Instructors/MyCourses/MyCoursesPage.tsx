import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Trash2 } from "lucide-react";
import { coursesData } from "../../../data/data";

interface Course {
  id: string | number;
  courseCode?: string;
  title: string;
  date?: string;
  image: string;
  name?: string;
  _id?: string;
}

interface ApiCourse {
  _id: string;
  name: string;
  code: string;
  startDate?: string;
  description?: string;
  prerequisites?: string;
  syllabus?: string;
  overview?: string;
  [key: string]: any;
}

// Image mapping for courses
const courseImageMap: { [key: string]: string } = {
  // "JAVA": "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&h=300&fit=crop",
  // "Software testing": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
  // "Automations with Java": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
  // "Python Basics": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
  // "SQL": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
};

const MyCoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        
        // Get token from localStorage
        const token = localStorage.getItem("token");
        
        const response = await fetch("https://enquiry-node.vercel.app/api/subjects", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch courses (Status: ${response.status})`);
        }
        
        const data = await response.json();
        
        console.log("Raw API Response:", JSON.stringify(data, null, 2));
        
        // Transform API data to match our Course interface
        const transformedCourses = data.map((apiCourse: ApiCourse) => {
          console.log(`Course: ${apiCourse.name}, Code: ${apiCourse.code}, StartDate: ${apiCourse.startDate}, Image: ${apiCourse.image}`);
          return {
            id: apiCourse._id || apiCourse.id,
            courseCode: apiCourse.code || "",
            title: apiCourse.name || "",
            date: apiCourse.startDate || "N/A",
            // Use image from API if available, otherwise fallback to mapping
            image: apiCourse.image || courseImageMap[apiCourse.name] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
            ...apiCourse
          };
        });
        
        setCourses(transformedCourses);
        setError(null);
      } catch (err) {
        console.error("Error fetching courses:", err);
        setError("Failed to load courses. Using static data.");
        // Fallback to static data on error
        setCourses(coursesData);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const handleViewMore = (course: Course) => {
    navigate(`/instructor/course/${course.id}`, {
      state: { course },
    });
  };

  const handleImageError = (courseId: string | number) => {
    console.warn(`Image failed to load for course: ${courseId}`);
    setImageErrors((prev) => ({
      ...prev,
      [courseId]: true,
    }));
  };

  const handleDelete = () => {
    // Add your delete logic here
    console.log("Delete clicked");
  };

  return (
    <div className="bg-gray-50 min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');
          
          * {
            font-family: 'Mada', sans-serif;
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .page-container {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }

          /* Header Container */
          .header-container {
            width: 100%;
            height: 60px;
            margin-top: 25px;
            background-color: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 1.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
          }

          .page-title {
            font-size: 24px;
            font-weight: 700;
            color: #000000;
            margin: 0;
            letter-spacing: -0.5px;
            flex: 1;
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
          }

          .delete-button:hover {
            background-color: #f3f4f6;
          }

          .delete-button:active {
            background-color: #e5e7eb;
          }

          /* Courses Wrapper Container - Wraps all course cards */
          .courses-wrapper {
            width: 100%;
            background-color: #ffffff;
            border: 1px solid #e5e7eb;
            margin-top: -9px;
            border-radius: 8px;
            padding: 1.5rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          }

          /* Courses Container */
          .courses-container {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }

          .course-card {
            display: flex;
            flex-direction: row;
            gap: 1.25rem;
            padding: 1.5rem;
            background: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            transition: all 0.2s;
            cursor: pointer;
            align-items: flex-start;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
            min-height: 180px;
          }

          .course-card:hover {
            border-color: #d1d5db;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          }

          .course-image {
            width: 180px;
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
            gap: 0.75rem;
            min-width: 0;
            height: 100%;
          }

          .course-meta {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 1rem;
            width: 100%;
          }

          .course-meta-left {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            flex: 1;
            min-width: 0;
          }

          .course-code-label {
            font-size: 0.75rem;
            color: #6b7280;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .course-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: #000000;
            margin: 0;
            line-height: 1.4;
          }

          .course-date {
            font-size: 0.875rem;
            color: #6b7280;
            font-weight: 400;
            white-space: nowrap;
            flex-shrink: 0;
          }

          .view-more-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: #1e3a8a;
            text-decoration: none;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: color 0.2s;
            background: none;
            border: none;
            padding: 0.25rem 0;
            width: fit-content;
            margin-top: 2.25rem;
          }

          .view-more-link:hover {
            color: #1e40af;
            text-decoration: underline;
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
          }

          /* Tablet Styles */
          @media (max-width: 1024px) {
            .header-container {
              padding: 1.25rem;
            }

            .courses-wrapper {
              padding: 1.25rem;
            }

            .page-title {
              font-size: 1.5rem;
            }

            .course-card {
              padding: 1.25rem;
              min-height: 160px;
            }

            .course-image {
              width: 160px;
              height: 120px;
            }

            .course-title {
              font-size: 1.125rem;
            }
          }

          /* Mobile Styles */
          @media (max-width: 768px) {
            .header-container {
              padding: 1rem;
            }

            .courses-wrapper {
              padding: 1rem;
            }

            .page-title {
              font-size: 1.25rem;
            }

            .delete-button {
              min-width: 36px;
              min-height: 36px;
            }

            .course-card {
              gap: 1rem;
              padding: 1rem;
              min-height: 140px;
            }

            .course-image {
              width: 140px;
              height: 105px;
            }

            .course-title {
              font-size: 1rem;
            }

            .course-date {
              font-size: 0.8rem;
            }
          }

          /* Extra Small Devices */
          @media (max-width: 640px) {
            .header-container {
              padding: 0.75rem;
            }

            .courses-wrapper {
              padding: 0.75rem;
            }

            .page-title {
              font-size: 1.125rem;
            }

            .delete-button {
              min-width: 32px;
              min-height: 32px;
            }

            .course-card {
              padding: 0.75rem;
              gap: 0.75rem;
              min-height: 120px;
            }

            .course-image {
              width: 120px;
              height: 90px;
            }

            .course-title {
              font-size: 0.95rem;
            }

            .course-meta {
              flex-direction: column;
              gap: 0.25rem;
            }
          }
        `}
      </style>

      <div className="page-container">
        {/* Header Container - Separate from course cards */}
        <div className="header-container">
          <h1 className="page-title">My Courses</h1>
          <button
            className="delete-button"
            onClick={handleDelete}
            title="Delete course"
            aria-label="Delete course"
          >
            <Trash2 size={20} className="text-gray-700" />
          </button>
        </div>

        {/* Courses Wrapper - White container that wraps all course cards */}
        <div className="courses-wrapper">
          {loading ? (
            <div className="empty-state">
              <p className="empty-state-title">Loading Courses...</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <p className="empty-state-title">Note</p>
              <p className="empty-state-text">{error}</p>
            </div>
          ) : courses && courses.length > 0 ? (
            <div className="courses-container">
              {courses.map((course) => (
                <div key={course.id} className="course-card">
                  <img
                    src={
                      imageErrors[course.id]
                        ? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
                        : course.image
                    }
                    alt={course.title}
                    className="course-image"
                    loading="lazy"
                    onError={() => handleImageError(course.id)}
                  />
                  <div className="course-content">
                    <div className="course-meta">
                      <div className="course-meta-left">
                        <p className="course-code-label">{course.courseCode}</p>
                        <h3 className="course-title">{course.title}</h3>
                      </div>
                      <span className="course-date">{course.date}</span>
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
    </div>
  );
};

export default MyCoursesPage;
