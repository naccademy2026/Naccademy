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
      // Replace with API call: const response = await fetch(`/api/classrooms/${moduleId}/people`);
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
    // Navigate back to class feed - this will be handled by your router
    // Example with React Router: navigate(`/classroom/${moduleId}/feed`);
    // Example with Next.js: router.push(`/classroom/${moduleId}/feed`);
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!peopleData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">No data available</div>
      </div>
    );
  }
  return (
  <div className="flex items-start justify-center bg-gray-50 w-full py-10">
    <div className="w-[750px] flex flex-col gap-3">


      <div className="bg-white border border-gray-200 rounded-xl px-6 py-4">
        <h2 className="text-[26px] font-semibold text-gray-900">Instructors</h2>
      </div>

   
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-6">
        <div className="flex flex-col gap-5">

          {peopleData.instructors.map((inst) => (
            <div key={inst.id} className="flex items-center gap-4">

              {/* Avatar / Initials Bubble */}
              {inst.avatar ? (
                <img
                  src={inst.avatar}
                  className="w-10 h-10 rounded-full object-cover"
                  alt={inst.name}
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#F4C2C2] flex items-center justify-center">
                  <span className="text-[#8B4513] font-semibold">{inst.initials}</span>
                </div>
              )}

              {/* Name */}
              <span className="text-gray-800 text-[16px] font-medium">{inst.name}</span>
            </div>
          ))}

        </div>
      </div>

      {/* ================= CLASSMATES HEADER BOX ================= */}
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-4">
        <h2 className="text-[26px] font-semibold text-gray-900">Classmates</h2>
      </div>

      {/* ================= CLASSMATES LIST BOX ================= */}
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-6">
        <div className="flex flex-col gap-5">

          {peopleData.classmates.map((c) => (
            <div key={c.id} className="flex items-center gap-4">

              {c.avatar ? (
                <img
                  src={c.avatar}
                  className="w-10 h-10 rounded-full object-cover"
                  alt={c.name}
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#F4C2C2] flex items-center justify-center">
                  <span className="text-[#8B4513] font-semibold">{c.initials}</span>
                </div>
              )}

              <span className="text-gray-800 text-[16px] font-medium">{c.name}</span>
            </div>
          ))}

        </div>
      </div>

    </div>
  </div>
);

};

export default ClassroomPeople;