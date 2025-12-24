import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

interface FeedItem {
  id: number;
  author: string;
  action: string;
  title: string;
  date: string;
  icon: string;
}

interface ClassFeedData {
  batchName: string;
  batchNo: number;
  startDate: string;
  timings: string;
  image: string;
  participants: string[];
  feed: FeedItem[];
}

const ClassFeed: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  
  const [data, setData] = useState<ClassFeedData | null>(null);
  const [filterType, setFilterType] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const filterOptions = ["All", "Assignments", "Announcements", "Materials", "Interviews"];

  useEffect(() => {
    if (moduleId) {
      fetchClassFeed();
    }
  }, [moduleId]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.custom-dropdown')) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const fetchClassFeed = async () => {
    const response = await fetch("/MyClassrooms.json");
    const json = await response.json();
    setData(json.classFeedData[moduleId!]);
  };

  const handleShowPeople = () => {
    navigate(`/classrooms/${moduleId}/people`);
  };

  const handleProjectClick = (id: number) => {
    navigate(`/classrooms/${moduleId}/project/${id}`);
  };

  const handleExamClick = (id: number) => {
    navigate(`/classrooms/${moduleId}/exam/${id}`);
  };

  const handleNotesClick = (id: number) => {
    navigate(`/classrooms/${moduleId}/notes/${id}`);
  };

  const handleMockClick = (id: number) => {
    navigate(`/classrooms/${moduleId}/mock/${id}`);
  };

  if (!data) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#F8F8F8]">
      {/* Main container with max-width from Figma: 1072px */}
      <div className="w-full max-w-[1150px] flex flex-col gap-3 sm:gap-[14px]">

        {/* OUTER CONTAINER - Width: 1072px, Padding: 24px, Border */}
        <div className="w-full bg-white border border-[#E1E1E1] rounded-[8px] p-4 sm:p-5 lg:p-[24px]">
          
          {/* HEADER BANNER - Width: 1024px (inside container) */}
          <div className="w-full bg-white border border-[#E1E1E1] rounded-[20px] overflow-hidden">
            <div className="relative h-[160px] sm:h-[200px] lg:h-[234px]">
              {/* Banner Image */}
              <img 
                src={data.image} 
                className="w-full h-full object-cover" 
                alt="banner" 
              />

              {/* Date & Timing Info - Top Right */}
              <div className="absolute top-0 right-0 sm:top-0 sm:right-0 w-[186px] h-[58px] bg-white/70 backdrop-blur-sm shadow-md rounded-tr-[20px] rounded-bl-[20px] px-[12px] py-[8px] opacity-100">
                <p className="font-['Mada'] font-normal text-xs sm:text-[14px] leading-[24px] text-black whitespace-nowrap">
                  Start Date: {data.startDate}
                </p>
                <p className="font-['Mada'] font-normal text-xs sm:text-[14px] leading-[24px] text-black whitespace-nowrap">
                  Timings: {data.timings}
                </p>
              </div>

              {/* Bottom Section */}
              <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 pb-4 flex justify-between items-end">
                
                {/* Left: Batch Info */}
                <div className="flex flex-col">
                  <h2 className="font-['Mada'] font-semibold text-lg sm:text-xl lg:text-[20px] leading-[24px] text-white">
                    {data.batchName}
                  </h2>
                  <p className="font-['Mada'] font-normal text-sm sm:text-[16px] leading-[24px] text-white">
                    Batch Name:
                  </p>
                  <p className="font-['Mada'] font-normal text-sm sm:text-[16px] leading-[24px] text-white">
                    Batch No. {data.batchNo}
                  </p>
                </div>

                {/* Right: Participants Stack */}
                <div className="flex flex-col items-end gap-2">
                  {/* Participant Avatars - Stacked vertically above button */}
                  <div className="flex gap-1">
                    {data.participants.slice(0, 3).map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        className="w-[31.57px] h-[31.57px] rounded-full object-cover opacity-100"
                        alt="participant"
                      />
                    ))}
                  </div>

                  {/* Show All People Button - Below avatars */}
                  <button
                    onClick={handleShowPeople}
                    className="font-['Mada'] font-normal text-xs sm:text-[12px] leading-[100%] text-white hover:underline cursor-pointer transition-all whitespace-nowrap"
                  >
                    Show all people
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* CLASS FEED HEADER - CUSTOM DROPDOWN (FULLY RESPONSIVE) */}
        <div className="w-full flex flex-row justify-between items-center bg-white py-3 sm:py-4 px-4 sm:px-5 lg:px-[20px] gap-3 sm:gap-4 rounded-lg border border-[#E1E1E1]">
          <h1 className="font-['Mada'] font-semibold text-xl sm:text-2xl md:text-3xl lg:text-[32px] leading-[100%] text-black flex-shrink-0">
            Class Feed
          </h1>

          {/* Custom Dropdown - No Overflow Issues */}
          <div className="relative w-[120px] sm:w-[140px] md:w-[179px] flex-shrink-0 custom-dropdown">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full bg-[#EFEFEF] rounded-xl py-2 pl-3 sm:pl-4 pr-8 sm:pr-10 font-['Mada'] text-xs sm:text-sm md:text-base text-[#5E5E5E] hover:bg-[#E5E5E5] transition-colors flex items-center justify-between"
            >
              <span className="truncate">{filterType}</span>
              <svg 
                width="10" 
                height="6" 
                viewBox="0 0 12 8" 
                fill="none"
                className={`absolute right-2 sm:right-3 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
              >
                <path
                  d="M1 1L6 6L11 1"
                  stroke="#5E5E5E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute z-50 mt-1 w-full bg-white border border-[#E1E1E1] rounded-lg shadow-lg overflow-hidden">
                {filterOptions.map((option) => (
                  <div
                    key={option}
                    onClick={() => {
                      setFilterType(option);
                      setDropdownOpen(false);
                    }}
                    className={`px-3 sm:px-4 py-2 font-['Mada'] text-xs sm:text-sm md:text-base cursor-pointer transition-colors ${
                      filterType === option
                        ? 'bg-[#EFEFEF] text-[#031D4F] font-medium'
                        : 'text-[#5E5E5E] hover:bg-gray-50'
                    }`}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* FEED LIST */}
        <div className="w-full">
          <div className="bg-white px-3 sm:px-4 lg:px-5 py-3 border border-[#E1E1E1] rounded-xl">

            {data.feed.map((item, index) => (
              <div
                key={item.id}
                onClick={() => {
                  // Route based on title content
                  if (item.title.includes("Mock")) {
                    handleMockClick(item.id);
                    return;
                  }
                  if (item.title === "Exam Details") {
                    handleExamClick(item.id);
                    return;
                  }
                  if (item.title.includes("Notes")) {
                    handleNotesClick(item.id);
                    return;
                  }
                  // Default to project click
                  handleProjectClick(item.id);
                }}
                className={`flex items-start sm:items-center bg-white py-4 sm:py-[18px] px-3 sm:px-4 lg:px-6 gap-3 sm:gap-4 lg:gap-[17px] rounded-lg border border-[#E1E1E1] cursor-pointer hover:bg-gray-50 transition ${
                  index === 0 ? 'mt-2' : 'mt-3 sm:mt-4 lg:mt-5'
                } ${index === data.feed.length - 1 ? 'mb-2' : 'mb-0'}`}
              >
                {/* ICON - Width: 43px, Height: 44px - NO BACKGROUND */}
                <div className="w-10 h-10 sm:w-[43px] sm:h-11 flex items-center justify-center flex-shrink-0">
                  <img 
                    src={item.icon} 
                    className="w-10 h-10 sm:w-[43px] sm:h-11 object-contain" 
                    alt="feed-icon" 
                  />
                </div>

                {/* TEXT CONTENT */}
                <div className="flex flex-col flex-1 min-w-0">
                  {/* Main Text - Font size: 16px */}
                  <span className="font-['Mada'] font-normal text-sm sm:text-[16px] leading-[100%] text-black">
                    <strong className="font-semibold">{item.author}</strong> {item.action}{" "}
                    <strong className="font-semibold">{item.title}</strong>
                  </span>

                  {/* Date - Font size: 14px */}
                  <span className="font-['Mada'] font-normal text-xs sm:text-[14px] leading-[8px] text-[#5F5F5F] mt-3 sm:mt-4">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ClassFeed;