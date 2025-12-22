// FILE: JoinedClassrooms.tsx
// ROUTE: /classrooms/my-classes
// PURPOSE: Shows list of joined classrooms after entering class code

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

interface JoinedClassroomsData {
  joinedClassrooms: JoinedClass[];
}

const JoinedClassrooms: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<JoinedClassroomsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [link, setLink] = useState("");
  const [expandedClassrooms, setExpandedClassrooms] = useState<Set<number>>(new Set());

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch("/MyClassrooms.json");
      
      if (!response.ok) throw new Error("Failed to fetch data");
      
      const jsonData: JoinedClassroomsData = await response.json();
      setData(jsonData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinSubmit = () => {
    setShowModal(false);
    setLink("");
    // Optionally refresh data after joining a new class
    fetchData();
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
    navigate(`/classrooms/${moduleId}`);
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
        <div className="w-full bg-white border border-[#E1E1E1] rounded-lg px-4 md:px-5 lg:px-[20px] py-3 md:py-4 lg:py-[20px]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="font-['Mada'] font-semibold text-lg sm:text-xl md:text-[22px] lg:text-[24px] leading-tight text-[#000000]">
              My Classrooms
            </h2>

            <button
              onClick={() => setShowModal(true)}
              className="w-full sm:w-auto sm:min-w-[140px] lg:w-[168px] h-[32px] sm:h-[34px] flex items-center justify-center rounded-full border border-[#031D4F] bg-white font-['Mada'] font-normal text-base sm:text-lg lg:text-[20px] text-[#5F5F5F] hover:bg-gray-50 transition"
            >
              + Join
            </button>
          </div>
        </div>

        {/* CONTENT BOX */}
        <div className="w-full bg-white border border-[#E1E1E1] rounded-lg px-3 sm:px-4 md:px-5 lg:px-[20px] py-3 sm:py-4 lg:py-[20px] flex flex-col gap-3 sm:gap-4 lg:gap-[20px]">
          {data.joinedClassrooms.map((cls) => {
            const isExpanded = expandedClassrooms.has(cls.id);

            return (
              <div
                key={cls.id}
                className="border border-[#E1E1E1] rounded-lg overflow-hidden"
              >
                {/* Classroom Header */}
                <div
                  className="flex items-center justify-between cursor-pointer hover:bg-gray-50 transition p-3 sm:p-3 md:p-4"
                  onClick={() => toggleClassroom(cls.id)}
                >
                  <div className="flex items-center flex-1 gap-3 md:gap-4 lg:gap-5 min-w-0">
                    <img
                      src={cls.image}
                      className="w-14 h-10 sm:w-20 sm:h-14 md:w-24 md:h-16 lg:w-[170px] lg:h-[115px] object-cover rounded flex-shrink-0"
                      alt={cls.title}
                    />
                    <h3 className="font-['Mada'] font-normal text-sm sm:text-base md:text-lg lg:text-[20px] leading-tight text-black truncate pr-2">
                      {cls.title}
                    </h3>
                  </div>

                  {/* Arrow */}
                  <button
                    className="transition-transform flex-shrink-0 p-2"
                    style={{
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg width="10" height="6" viewBox="0 0 12 8" fill="none" className="sm:w-3 sm:h-2">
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
                  <div className="bg-gray-50/50">
                    {cls.modules.map((module, index) => (
                      <div
                        key={module.id}
                        onClick={() => handleModuleClick(module.id)}
                        className={`flex items-center justify-between py-3 sm:py-4 md:py-5 px-3 sm:px-4 md:px-6 lg:ml-[190px] cursor-pointer hover:bg-gray-100 ${
                          index !== cls.modules.length - 1
                            ? "border-b border-[#E5E5E5]"
                            : ""
                        }`}
                      >
                        <div className="flex-1 min-w-0 pr-3">
                          <h4 className="font-['Mada'] font-normal text-sm sm:text-base md:text-lg lg:text-[20px] leading-tight text-black mb-1 truncate">
                            {module.title}
                          </h4>
                          <p className="font-['Mada'] font-normal text-xs sm:text-sm md:text-[15px] lg:text-[16px] leading-relaxed text-black">
                            Batch No. {module.batchNo}
                          </p>
                          <p className="font-['Mada'] font-normal text-xs sm:text-[13px] lg:text-[14px] leading-relaxed text-black">
                            Timings: {module.timings}
                          </p>
                        </div>

                        <svg
                          width="10"
                          height="6"
                          viewBox="0 0 12 8"
                          fill="none"
                          className="-rotate-90 flex-shrink-0 sm:w-3 sm:h-2"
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

export default JoinedClassrooms;