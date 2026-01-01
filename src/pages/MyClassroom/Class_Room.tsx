// FILE: MyClassrooms.tsx
// ROUTE: /classrooms
// PURPOSE: Initial landing page - Before joining any classroom

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Course {
  id: number;
  title: string;
  type: string;
  rating: number;
  students: number;
  image: string;
}

interface Classroom {
  title: string;
  image: string;
  buttonText: string;
}

interface NoCourses {
  title: string;
  cta: string;
}

interface ClassroomData {
  classroom: Classroom;
  noCourses: NoCourses;
  courses: Course[];
}

const MyClassrooms: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<ClassroomData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [link, setLink] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch("./MyClassrooms.json");
      
      if (!response.ok) throw new Error("Failed to fetch data");
      
      const jsonData: ClassroomData = await response.json();
      setData(jsonData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinClass = () => {
    setShowModal(true);
  };

  const handleJoinSubmit = () => {
    // Navigate to joined classrooms page
    navigate("/classrooms/my-classes");
  };

  const handleCourseClick = (courseId: number) => {
    navigate(`/explore/${courseId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-lg md:text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen bg-white gap-3 px-4">
        <div className="text-base md:text-xl text-red-600 text-center">Error: {error}</div>
        <button
          onClick={fetchData}
          className="bg-[#031D4F] text-white py-2 px-6 rounded-lg hover:bg-[#052a6e] text-sm md:text-base"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-lg md:text-xl text-gray-600">No data available</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-3 sm:p-4 md:p-6 lg:p-8 bg-[#F8F8F8]">
      <div className="flex flex-col w-full max-w-[1150px] gap-3 sm:gap-4 lg:gap-5">

        {/* HEADER BOX */}
        <div className="w-full min-h-[56px] md:min-h-[66px] bg-white border border-[#E1E1E1] rounded-lg px-4 md:px-5 lg:px-[20px] py-3 md:py-4 lg:py-[12px] flex items-center">
          <h2 className="font-['Mada'] font-medium text-lg sm:text-xl md:text-2xl lg:text-[32px] leading-tight text-black break-words">
            {data.classroom.title}
          </h2>
        </div>

        {/* CONTENT BOX */}
        <div className="flex flex-col items-center w-full bg-white px-4 sm:px-5 md:px-6 pt-4 md:pt-5 pb-5 md:pb-6 gap-4 md:gap-5 rounded-lg border border-[#E1E1E1]">
          <img
            src={data.classroom.image}
            className="w-full max-w-[240px] sm:max-w-[280px] md:max-w-[350px] lg:max-w-[400px] h-48 sm:h-60 md:h-72 lg:h-80 object-contain"
            alt="Classroom"
          />
          <button
            type="button"
            onClick={handleJoinClass}
            className="w-full max-w-[180px] sm:max-w-[208px] h-[38px] sm:h-[40px] rounded-full px-4 sm:px-[12px] bg-[#031D4F] text-white text-[18px] font-[500] leading-[8px] tracking-[-0.1px] text-center font-['Mada'] flex items-center justify-center hover:bg-[#052a6e] active:bg-[#021a3d] transition"
          >
            {data.classroom.buttonText}
          </button>
        </div>

        {/* COURSES SECTION */}
        <div className="w-full bg-white px-3 sm:px-4 py-3 sm:py-4 rounded-lg border border-[#E1E1E1]">
          <div className="flex justify-between items-center mb-3 sm:mb-4 gap-2">
            <h2 className="font-['Mada'] font-semibold text-base sm:text-lg md:text-xl lg:text-[24px] leading-tight text-black">
              {data.noCourses.title}
            </h2>
            <span 
              onClick={() => navigate('/explore')}
              className="font-['Mada'] font-normal text-xs sm:text-sm md:text-[15px] lg:text-[16px] leading-tight text-black underline cursor-pointer hover:text-[#031D4F] transition whitespace-nowrap flex-shrink-0"
            >
              Explore more
            </span>
          </div>

          {/* Scrollable course cards */}
          <div className="flex items-start gap-3 sm:gap-4 md:gap-5 lg:gap-6 overflow-x-auto pb-3 sm:pb-4 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide">
            <style>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}</style>
            {data.courses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col bg-white min-w-[220px] sm:min-w-[240px] md:min-w-[260px] lg:min-w-[272px] max-w-[220px] sm:max-w-[240px] md:max-w-[260px] lg:max-w-[272px] rounded-2xl border border-[#E1E1E1] hover:shadow-lg transition-shadow cursor-pointer flex-shrink-0"
              >
                <div className="w-full px-3 md:px-4 pt-3 md:pt-4">
                  <div className="w-full h-28 sm:h-32 md:h-36 lg:h-40 rounded-xl overflow-hidden">
                    <img
                      src={course.image}
                      className="w-full h-full object-cover"
                      alt={course.title}
                    />
                  </div>
                </div>

                <div className="p-3 md:p-4 pb-4 md:pb-5 pl-5 sm:pl-6 md:pl-8 lg:pl-9 flex flex-col gap-2 sm:gap-3 flex-1 justify-between">
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <div>
                      <span className="inline-block bg-[#D8FFE6] py-0.5 sm:py-1 px-1.5 sm:px-2 rounded-lg text-[#20BC59] text-[14px] font-[500] leading-[14px] tracking-[0] font-['Mada']">
                        {course.type}           
                      </span>
                    </div>

                    <h3 className="font-['Mada'] font-semibold text-base sm:text-lg md:text-[19px] lg:text-[20px] leading-snug text-[#031D4F] line-clamp-2">
                      {course.title}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-2 sm:gap-3">
                    <div className="flex items-center">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="#FFD54A">
                        <path d="M12 .587l3.668 7.431L24 9.748l-6 5.854L19.335 24 12 20.013 4.665 24 6 15.602 0 9.748l8.332-1.73L12 .587z" />
                      </svg>
                      <span className="text-black text-[20px] font-[500] leading-[20px] tracking-[0] align-middle font-['Mada']">
                          {course.rating.toFixed(1)}
                      </span>
                      <span className="text-[#5E5E5E] text-[16px] font-[400] leading-[16px] tracking-[0] align-middle ml-1.5 sm:ml-2 font-['Mada']">
                        ({course.students.toLocaleString()})
                      </span>

                    </div>
                    <button
                      type="button"
                      className="w-full max-w-[180px] sm:max-w-[208px] h-[36px] sm:h-[40px] rounded-full px-3 sm:px-[12px] bg-[#031D4F] text-white text-[20px] font-[600] leading-[20px] tracking-[0] text-center font-['Mada'] flex items-center justify-center hover:bg-[#052a6e] active:bg-[#021a3d] transition"
                      onClick={(e) => {
                      e.stopPropagation();
                      handleCourseClick(course.id);
                    }}
                    >
                      Enroll now
                    </button>
                  </div>  

                  </div>  
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* JOIN CLASS MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl md:rounded-[24px] shadow-xl w-full max-w-[90vw] sm:max-w-[450px] md:max-w-[469px] p-5 sm:p-6 md:px-8 md:py-7 lg:px-[36px] lg:py-[32px]">
            
            <div className="flex justify-between items-start mb-5 sm:mb-6 md:mb-8">
              <h2 className="font-['Mada'] font-normal text-lg sm:text-xl md:text-[24px] leading-tight text-black">
                Join Class
              </h2>
              
              <button
                type="button"
                className="text-[#1D1B20] hover:text-gray-700 transition p-1 -mr-1 -mt-1"
                onClick={() => setShowModal(false)}
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="sm:w-[14px] sm:h-[14px]">
                  <path
                    d="M1 1L13 13M1 13L13 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mb-5 sm:mb-6 md:mb-8">
              <div className="flex flex-col gap-2.5 sm:gap-3 md:gap-[20px]">
                <label className="font-['Mada'] font-medium text-sm sm:text-[15px] md:text-[16px] leading-tight text-black">
                  Class Link
                </label>
                
                <p className="font-['Mada'] font-normal text-xs sm:text-sm md:text-[16px] leading-snug text-[#5F5F5F]">
                  Please ask instructor for the class link, then enter it here.
                </p>
                
                <input
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="Class Pin"
                  className="w-full h-[44px] sm:h-[48px] md:h-[51px] border border-gray-300 rounded-lg px-3 sm:px-4 font-['Mada'] text-sm md:text-base text-[#5F5F5F] placeholder:text-[#5F5F5F] focus:outline-none focus:border-[#031D4F] focus:ring-1 focus:ring-[#031D4F]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={link.trim() === ""}
                onClick={handleJoinSubmit}
                className={`w-[90px] sm:w-[104px] h-[30px] sm:h-[32px] rounded-full px-3 sm:px-[12px] flex items-center justify-center font-['Mada'] font-medium text-xs sm:text-sm transition
                ${link.trim()
                ? "bg-[#031D4F] text-white hover:bg-[#052a6e] cursor-pointer"
                : "bg-[#A3A3A3] text-white cursor-not-allowed"
                }`}
              >
                Join
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyClassrooms;