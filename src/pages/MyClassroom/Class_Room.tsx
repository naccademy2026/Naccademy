import React, { useState, useEffect } from "react";

// Types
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

interface CourseModule {
  id: number;
  title: string;
  batchNo: number;
  timings: string;
}

interface JoinedClass {
  id: number;
  title: string;
  image: string;
  instructor: string;
  students: number;
  rating: number;
  modules: CourseModule[];
}

interface ClassroomData {
  classroom: Classroom;
  noCourses: NoCourses;
  courses: Course[];
  joinedClassrooms: JoinedClass[];
}

interface MyClassroomsProps {
  onModuleClick?: (moduleId: number) => void;
}

const MyClassrooms: React.FC<MyClassroomsProps> = ({ onModuleClick }) => {
  const [data, setData] = useState<ClassroomData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const [link, setLink] = useState("");
  const [expandedClassrooms, setExpandedClassrooms] = useState<Set<number>>(new Set());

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
    setJoined(true);
    setShowModal(false);
    setLink("");
  };

  const handleCourseClick = (courseId: number) => {
    console.log(`Navigate to course ${courseId}`);
  };

  const toggleClassroom = (classroomId: number) => {
    setExpandedClassrooms(prev => {
      const newSet = new Set(prev);
      if (newSet.has(classroomId)) {
        newSet.delete(classroomId);
      } else {
        newSet.add(classroomId);
      }
      return newSet;
    });
  };

  const handleModuleClick = (moduleId: number) => {
    if (onModuleClick) {
      onModuleClick(moduleId);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen bg-white gap-3">
        <div className="text-xl text-red-600">Error: {error}</div>
        <button
          onClick={fetchData}
          className="bg-[#031D4F] text-white py-2 px-6 rounded-lg hover:bg-[#052a6e]"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">No data available</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#F8F8F8]">
      {/* Main container with max-width from Figma */}
      <div className="flex flex-col w-full max-w-[1150px] gap-4 lg:gap-5">

        {/* INITIAL VIEW - BEFORE JOINING */}
        {!joined && (
          <>
            {/* HEADER BOX */}
            <div className="w-full h-auto lg:h-[66px] bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-[20px] py-3 lg:py-[12px]">
              <div className="flex items-center gap-[10px] h-full">
                <h2 className="font-['Mada'] font-medium text-xl sm:text-2xl lg:text-[32px] leading-[100%] text-black">
                  {data.classroom.title}
                </h2>
              </div>
            </div>

            {/* CONTENT BOX */}
            <div className="flex flex-col items-center w-full bg-white px-4 sm:px-5 pt-4 pb-6 gap-4 rounded-lg border border-[#E1E1E1]">
              <img
                src={data.classroom.image}
                className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[400px] h-60 sm:h-72 lg:h-80 object-contain"
                alt="Classroom"
              />

              <button
                type="button"
                onClick={handleJoinClass}
                className="w-full max-w-[208px] h-[40px] rounded-[500px] px-[12px] bg-[#031D4F] text-white text-base font-semibold flex items-center justify-center hover:bg-[#052a6e] active:bg-[#021a3d] transition"
              >
                {data.classroom.buttonText}
              </button>
            </div>
          </>
        )}

        {/* JOINED VIEW */}
        {joined && (
          <>
            {/* HEADER BOX */}
            <div className="w-full bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-[20px] py-4 lg:py-[20px]">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
                <h2 className="font-['Mada'] font-semibold text-xl sm:text-[22px] lg:text-[24px] leading-[100%] text-[#000000]">
                  My Classrooms
                </h2>

                <button
                  onClick={() => setShowModal(true)}
                  className="w-full sm:w-auto sm:min-w-[140px] lg:w-[168px] h-[34px] flex items-center justify-center rounded-[26px] border border-[#031D4F] bg-white font-['Mada'] font-normal text-lg lg:text-[20px] leading-[8px] text-[#5F5F5F] hover:bg-gray-50 transition"
                >
                  + Join
                </button>
              </div>
            </div>

            {/* CONTENT BOX */}
            <div className="w-full bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-[20px] py-4 lg:py-[20px] flex flex-col gap-4 lg:gap-[20px]">
              {data.joinedClassrooms.map((cls) => {
                const isExpanded = expandedClassrooms.has(cls.id);

                return (
                  <div
                    key={cls.id}
                    className="border border-[#E1E1E1] rounded-[8px] overflow-hidden"
                  >
                    {/* Classroom Header */}
                    <div
                      className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition p-3 sm:p-0"
                      onClick={() => toggleClassroom(cls.id)}
                    >
                      <div className="flex items-center flex-1 gap-3 sm:gap-0">
                        <img
                          src={cls.image}
                          className="w-16 h-12 sm:w-24 sm:h-16 lg:w-[170px] lg:h-[115px] object-cover rounded sm:rounded-none"
                          alt={cls.title}
                        />
                        <h3 className="sm:ml-5 font-['Mada'] font-normal text-base sm:text-lg lg:text-[20px] leading-[100%] text-black">
                          {cls.title}
                        </h3>
                      </div>

                      {/* Arrow */}
                      <button
                        className="mr-2 sm:mr-4 transition-transform flex-shrink-0"
                        style={{
                          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                          <path
                            d="M1 1L6 6L11 1"
                            stroke="#5F5F5F"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Expanded Modules */}
                    {isExpanded && (
                      <div className="pl-4 sm:pl-8 lg:ml-[190px] lg:pl-0">
                        {cls.modules.map((module, index) => (
                          <div
                            key={module.id}
                            onClick={() => handleModuleClick(module.id)}
                            className={`flex items-center justify-between py-4 sm:py-5 pr-4 sm:pr-6 cursor-pointer hover:bg-gray-50 ${
                              index !== cls.modules.length - 1
                                ? "border-b border-[#E5E5E5]"
                                : ""
                            }`}
                          >
                            <div>
                              <h4 className="font-['Mada'] font-normal text-base sm:text-lg lg:text-[20px] leading-[100%] text-black mb-1">
                                {module.title}
                              </h4>
                              <p className="font-['Mada'] font-normal text-sm sm:text-[15px] lg:text-[16px] leading-[24px] text-black">
                                Batch No. {module.batchNo}
                              </p>
                              <p className="font-['Mada'] font-normal text-xs sm:text-[13px] lg:text-[14px] leading-[24px] text-black">
                                Timings: {module.timings}
                              </p>
                            </div>

                            <svg
                              width="12"
                              height="8"
                              viewBox="0 0 12 8"
                              fill="none"
                              className="-rotate-90 flex-shrink-0"
                            >
                              <path
                                d="M1 1L6 6L11 1"
                                stroke="#5F5F5F"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* COURSES SECTION - ONLY SHOW BEFORE JOINING */}
        {!joined && (
          <div className="w-full bg-white px-4 py-4 rounded-lg border border-[#E1E1E1]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-['Mada'] font-semibold text-lg sm:text-xl lg:text-[24px] leading-[100%] text-black">
                {data.noCourses.title}
              </h2>
              <span className="font-['Mada'] font-normal text-sm sm:text-[15px] lg:text-[16px] leading-[100%] text-black underline cursor-pointer hover:text-[#031D4F] transition whitespace-nowrap">
                Explore more
              </span>
            </div>

            {/* Scrollable course cards */}
            <div className="flex items-start gap-4 sm:gap-5 lg:gap-6 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
              {data.courses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col bg-white min-w-[240px] sm:min-w-[260px] lg:min-w-[272px] max-w-[240px] sm:max-w-[260px] lg:max-w-[272px] h-auto lg:h-[440px] rounded-[20px] border border-[#E1E1E1] hover:shadow-lg transition-shadow cursor-pointer flex-shrink-0"
                >
                  <div className="w-full px-3 sm:px-4 pt-3 sm:pt-4">
                    <div className="w-full h-32 sm:h-36 lg:h-40 rounded-xl overflow-hidden">
                      <img
                        src={course.image}
                        className="w-full h-full object-cover"
                        alt={course.title}
                      />
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 pb-4 sm:pb-5 pl-6 sm:pl-8 lg:pl-9 flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-3">
                      <div>
                        <span className="inline-block bg-[#D8FFE6] py-1 px-2 rounded-lg text-[#20BC59] text-xs sm:text-sm font-medium">
                          {course.type}
                        </span>
                      </div>
                      <h3 className="font-['Mada'] font-semibold text-lg sm:text-[19px] lg:text-[20px] leading-[24px] text-[#031D4F]">
                        {course.title}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 24 24" fill="#FFD54A">
                          <path d="M12 .587l3.668 7.431L24 9.748l-6 5.854L19.335 24 12 20.013 4.665 24 6 15.602 0 9.748l8.332-1.73L12 .587z" />
                        </svg>
                        <span className="text-black text-lg sm:text-xl font-medium">{course.rating.toFixed(1)}</span>
                        <span className="text-[#5E5E5E] text-sm sm:text-base ml-2">
                          ({course.students.toLocaleString()})
                        </span>
                      </div>
                      
                      <button
                        type="button"
                        className="w-full max-w-[208px] h-[40px] rounded-[500px] px-[12px] bg-[#031D4F] text-white text-sm sm:text-base font-semibold flex items-center justify-center hover:bg-[#052a6e] active:bg-[#021a3d] transition"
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
        )}

      </div>

      {/* JOIN CLASS MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50 p-4">
          {/* Modal Container - Width: 469px, Border radius: 24px, Padding: 32px 36px */}
          <div className="bg-white rounded-[24px] shadow-xl w-full max-w-[469px] p-6 sm:px-8 sm:py-7 lg:px-[36px] lg:py-[32px]">
            
            {/* Header with Title and Close Button */}
            <div className="flex justify-between items-start mb-6 sm:mb-8">
              {/* Join Class Title - Font: Mada Regular 24px, Line height: 100% */}
              <h2 className="font-['Mada'] font-normal text-xl sm:text-[24px] leading-[100%] text-black">
                Join Class
              </h2>
              
              {/* X Icon - Width: 14px, Height: 14px */}
              <button
                type="button"
                className="text-[#1D1B20] hover:text-gray-700 transition"
                onClick={() => setShowModal(false)}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 1L13 13M1 13L13 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Class Link Section - Width: 370px, Height: 111px, Gap: 20px */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col gap-3 sm:gap-[20px]">
                {/* Class Link Label - Font: Mada Medium 16px, Line height: 100% */}
                <label className="font-['Mada'] font-medium text-sm sm:text-[16px] leading-[100%] text-black">
                  Class Link
                </label>
                
                {/* Description - Font: Mada Regular 16px, Line height: 8px */}
                <p className="font-['Mada'] font-normal text-xs sm:text-[16px] leading-[8px] text-[#5F5F5F]">
                  Please ask instructor for the class link, then enter it here.
                </p>
                
                {/* Input Field - Width: 370px, Height: 51px */}
                <input
                  type="text"
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="Class Pin"
                  className="w-full h-[48px] sm:h-[51px] border border-gray-300 rounded-lg px-4 font-['Mada'] text-sm sm:text-base text-[#5F5F5F] placeholder:text-[#5F5F5F] focus:outline-none focus:border-[#031D4F] focus:ring-1 focus:ring-[#031D4F]"
                />
              </div>
            </div>

            {/* Join Button */}
            <div className="flex justify-end">
              <button
                type="button"
                disabled={link.trim() === ""}
                onClick={handleJoinSubmit}
                className={`w-[104px] h-[32px] rounded-full p-[12px] flex items-center justify-center font-['Mada'] font-medium text-sm transition opacity-100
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

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default MyClassrooms;