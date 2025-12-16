import React, { useState, useEffect } from "react";

interface Person {
  id: number;
  name: string;
  avatar?: string;
  initials: string;
}

interface PeopleData {
  instructors: Person[];
  classmates: Person[];
}

interface ClassroomPeopleProps {
  moduleId: number;
  onBack?: () => void;
}

const ClassroomPeople: React.FC<ClassroomPeopleProps> = ({ moduleId, onBack }) => {
  const [peopleData, setPeopleData] = useState<PeopleData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPeopleData();
  }, [moduleId]);

  const fetchPeopleData = async () => {
    try {
      const response = await fetch("./MyClassrooms.json");
      const json = await response.json();
      
      const data = json.peopleBatchData?.[moduleId.toString()];
      
      if (data) {
        setPeopleData(data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch people data:", error);
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#F8F8F8]">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!peopleData) {
    return (
      <div className="flex flex-col items-center w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#F8F8F8]">
        <div className="text-xl text-gray-600">No data available</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#F8F8F8]">
      {/* Main Content Container - Width: 1150px from Figma (but content is 1071px) */}
      <div className="flex flex-col w-full max-w-[1150px] gap-4 lg:gap-5">

        {/* ================= INSTRUCTORS HEADER ================= */}
        {/* Width: 1071px, Height: 67px, Padding: 12px 20px */}
        <div className="w-full max-w-[1150px] bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-[20px] py-3 lg:py-[12px]">
          <h2 className="font-['Mada'] font-semibold text-2xl sm:text-3xl lg:text-[32px] leading-[100%] text-black">
            Instructors
          </h2>
        </div>

        {/* ================= INSTRUCTORS LIST ================= */}
        <div className="w-full max-w-[1150px] bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-6 py-4 sm:py-5 lg:py-6">
          <div className="flex flex-col gap-4 sm:gap-5">

            {peopleData.instructors.map((inst) => (
              <div key={inst.id} className="flex items-center gap-3 sm:gap-4">

                {/* Avatar / Initials Bubble - Width: 36px, Height: 36px */}
                {inst.avatar ? (
                  <img
                    src={inst.avatar}
                    className="w-9 h-9 sm:w-[36px] sm:h-[36px] rounded-full object-cover flex-shrink-0"
                    alt={inst.name}
                  />
                ) : (
                  <div className="w-9 h-9 sm:w-[36px] sm:h-[36px] rounded-full bg-[#F4C2C2] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#8B4513] font-semibold text-sm sm:text-base">{inst.initials}</span>
                  </div>
                )}

                {/* Name - Font size: 16px, Line height: 100% */}
                <span className="font-['Mada'] font-normal text-sm sm:text-[16px] leading-[100%] text-black">
                  {inst.name}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* ================= CLASSMATES HEADER ================= */}
        {/* Width: 1071px, Height: 67px, Padding: 12px 20px */}
        <div className="w-full max-w-[1150px] bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-[20px] py-3 lg:py-[12px]">
          <h2 className="font-['Mada'] font-semibold text-2xl sm:text-3xl lg:text-[32px] leading-[100%] text-black">
            Classmates
          </h2>
        </div>

        {/* ================= CLASSMATES LIST ================= */}
        <div className="w-full max-w-[1150px] bg-white border border-[#E1E1E1] rounded-[8px] px-4 sm:px-5 lg:px-6 py-4 sm:py-5 lg:py-6">
          <div className="flex flex-col gap-4 sm:gap-5">

            {peopleData.classmates.map((c) => (
              <div key={c.id} className="flex items-center gap-3 sm:gap-4">

                {/* Avatar / Initials Bubble - Width: 36px, Height: 36px */}
                {c.avatar ? (
                  <img
                    src={c.avatar}
                    className="w-9 h-9 sm:w-[36px] sm:h-[36px] rounded-full object-cover flex-shrink-0"
                    alt={c.name}
                  />
                ) : (
                  <div className="w-9 h-9 sm:w-[36px] sm:h-[36px] rounded-full bg-[#F4C2C2] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#8B4513] font-semibold text-sm sm:text-base">{c.initials}</span>
                  </div>
                )}

                {/* Name - Font size: 16px, Line height: 100% */}
                <span className="font-['Mada'] font-normal text-sm sm:text-[16px] leading-[100%] text-black">
                  {c.name}
                </span>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ClassroomPeople;