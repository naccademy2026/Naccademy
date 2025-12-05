import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

const MyClassrooms: React.FC = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<ClassroomData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Controls switching UI after join
  const [joined, setJoined] = useState<boolean>(false);

  // MODAL STATES
  const [showModal, setShowModal] = useState(false);
  const [pin, setPin] = useState("");
  const [link, setLink] = useState("");

  // EXPANDED CLASSROOMS STATE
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
    setPin("");
    setLink("");
  };

  const handleCourseClick = (courseId: number) => {
    navigate(`/course/${courseId}`);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen bg-white gap-4">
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
    <div className="flex flex-col items-start bg-white p-6 relative ml-6">
      <div className="flex flex-col w-full max-w-[880px] gap-7 mr-1">

        {/* INITIAL VIEW - BEFORE JOINING */}
        {!joined && (
          <div className="flex flex-col items-start self-stretch bg-white py-6 px-6 gap-2 rounded-lg border border-[#E1E1E1]">
            <h2 className="text-black text-2xl font-bold ml-6">
              {data.classroom.title}
            </h2>

            <div className="flex flex-col items-center self-stretch py-5 ml-6 gap-3">
              <img
                src={data.classroom.image}
                className="w-[400px] h-80 object-contain"
                alt="Classroom"
              />
              <button
                type="button"
                className="w-auto bg-[#031D4F] text-white border border-[#031D4F] text-lg font-semibold py-[15px] px-[66px] rounded-full shadow-md hover:bg-[#052a6e] active:bg-[#021a3d] transition-colors cursor-pointer"
                style={{ backgroundColor: '#031D4F', color: '#FFFFFF', border: '1px solid #031D4F' }}
                onClick={handleJoinClass}
              >
                {data.classroom.buttonText}
              </button>
            </div>
          </div>
        )}

        {/* JOINED VIEW - MY CLASSROOMS LIST */}
        {joined && (
          <div className="w-full bg-white border border-[#E1E1E1] rounded-xl p-8 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b border-[#E1E1E1] pb-4 mb-4">
              <h2 className="font-mada font-semibold text-2xl leading-none tracking-normal text-[#031D4F] flex-1">
                My Classrooms
              </h2>

              <button
                onClick={() => setShowModal(true)}
                className="bg-[#031D4F] text-white text-base font-semibold px-6 py-2 rounded-full shadow-sm hover:bg-[#052a6e] transition ml-auto"
              >
                + Join
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {data.joinedClassrooms.map((cls) => {
                const isExpanded = expandedClassrooms.has(cls.id);
                
                return (
                  <div
                    key={cls.id}
                    className="border border-[#E1E1E1] rounded-lg overflow-hidden"
                  >
                    {/* Classroom Header */}
                    <div
                      className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition"
                      onClick={() => toggleClassroom(cls.id)}
                    >
                      <div className="flex items-center flex-1">
                        <img
                          src={cls.image}
                          className="w-[170px] h-[115px] object-cover"
                          alt={cls.title}
                        />
                        <div className="flex flex-col flex-1 ml-5">
                          <h3 className="text-[20px] font-normal text-black" style={{ fontFamily: 'Mada, sans-serif', lineHeight: '100%' }}>
                            {cls.title}
                          </h3>
                        </div>
                      </div>

                      <button 
                        className="w-8 h-8 flex items-center justify-center text-gray-600 transition-transform mr-4"
                        style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>

                    {/* Expanded Modules Section */}
                    {isExpanded && (
                      <div className="bg-white" style={{ marginLeft: '190px' }}>
                        {cls.modules.map((module, index) => (
                          <div
                            key={module.id}
                            className={`flex items-center justify-between py-5 pr-6 hover:bg-gray-50 transition cursor-pointer ${
                              index !== cls.modules.length - 1 ? 'border-b border-[#E5E5E5]' : ''
                            }`}
                          >
                            <div className="flex-1">
                              <h4 className="text-[20px] font-normal text-black mb-1" style={{ fontFamily: 'Mada, sans-serif', lineHeight: '100%' }}>
                                {module.title}
                              </h4>
                              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'Mada, sans-serif' }}>
                                Batch No. {module.batchNo}
                              </p>
                              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'Mada, sans-serif' }}>
                                Timings: {module.timings}
                              </p>
                            </div>
                            
                            <button className="text-gray-400 hover:text-gray-600">
                              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* COURSES SECTION - ONLY SHOW BEFORE JOINING */}
        {!joined && (
          <div className="flex-1 self-stretch bg-white px-4 py-4 rounded-lg border border-[#E1E1E1]">
            <div className="flex justify-between items-center mt-0">
              <h2 className="text-black text-2xl font-bold">
                {data.noCourses.title}
              </h2>

              <span className="text-black text-base font-medium cursor-pointer hover:underline whitespace-nowrap">
                Explore more
              </span>
            </div>

            <div className="flex items-start gap-6 overflow-x-auto pb-4 mt-4">
              {data.courses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col bg-white min-w-[272px] max-w-[272px] h-[440px] rounded-[20px] border border-[#E1E1E1] hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="w-full px-4 pt-4">
                    <div className="w-full h-40 rounded-xl overflow-hidden">
                      <img
                        src={course.image}
                        className="w-full h-full object-cover"
                        alt={course.title}
                      />
                    </div>
                  </div>

                  <div className="p-4 pb-5 flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-3">
                      <div>
                        <span className="inline-block bg-[#D8FFE6] py-1 px-2 rounded-lg text-[#20BC59] text-sm font-medium">
                          {course.type}
                        </span>
                      </div>

                      <h3 className="text-[#031D4F] text-xl font-bold line-clamp-3 min-h-[84px]">
                        {course.title}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="#FFD54A">
                          <path d="M12 .587l3.668 7.431L24 9.748l-6 5.854L19.335 24 12 20.013 4.665 24 6 15.602 0 9.748l8.332-1.73L12 .587z" />
                        </svg>
                        <span className="text-black text-xl font-medium">{course.rating.toFixed(1)}</span>
                        <span className="text-[#5E5E5E] text-base ml-2">
                          ({course.students.toLocaleString()})
                        </span>
                      </div>
                      
                      <button
                        type="button"
                        className="w-full bg-[#031D4F] text-white border border-[#031D4F] text-base font-semibold py-3 px-6 rounded-xl shadow-md hover:bg-[#052a6e] active:bg-[#021a3d] transition-colors"
                        style={{ background: '#031D4F', color: '#FFFFFF', border: '1px solid #031D4F' }}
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
        <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
          <div
            className="bg-white rounded-[24px] shadow-xl w-[469px] max-w-[92%] flex flex-col"
            style={{ padding: "32px 36px", boxShadow: "1px 4px 8px 2px #0000001A" }}
          >
            {/* Header */}
            <div className="flex justify-between items-start">
              <h2 className="text-2xl font-bold text-black">Join Class</h2>
              <button
                type="button"
                className="text-2xl text-gray-500 font-normal leading-none hover:text-gray-700"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto mt-4 mb-4">
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-semibold text-black block mb-1">
                    Class Pin
                  </label>
                  <p className="text-xs text-gray-500 mb-2">
                    Please ask instructor for the class pin, then enter it here.
                  </p>
                  <input
                    type="text"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Class Pin"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#031D4F] placeholder:text-gray-400"
                  />
                </div>

                <div className="text-center text-gray-400 text-sm">or</div>

                <div>
                  <label className="text-sm font-semibold text-black block mb-1">
                    Class Link
                  </label>
                  <p className="text-xs text-gray-500 mb-2">
                    Please ask instructor for the class link, then enter it here.
                  </p>
                  <input
                    type="text"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="Class Link"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#031D4F] placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end">
              <button
                type="button"
                disabled={pin.trim() === "" && link.trim() === ""}
                onClick={handleJoinSubmit}
                className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  pin.trim() || link.trim() ? "hover:bg-[#052a6e] cursor-pointer" : "cursor-not-allowed"
                }`}
                style={{
                  backgroundColor: pin.trim() || link.trim() ? "#031D4F" : "#A3A3A3",
                  color: "#FFFFFF",
                  boxShadow: pin.trim() || link.trim() ? "1px 4px 8px 2px #0000001A" : undefined,
                }}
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