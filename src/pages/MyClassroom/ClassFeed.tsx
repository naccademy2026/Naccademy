import React, { useState, useEffect } from "react";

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

interface ClassFeedProps {
  moduleId: number;
  onBack?: () => void;
  onShowPeople?: () => void;
}

const ClassFeed: React.FC<ClassFeedProps> = ({ moduleId, onBack, onShowPeople }) => {
  const [data, setData] = useState<ClassFeedData | null>(null);
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    fetchClassFeed();
  }, [moduleId]);

  const fetchClassFeed = async () => {
    // Replace with API call: const response = await fetch(`/api/classrooms/${moduleId}/feed`);
    const response = await fetch("./MyClassrooms.json");
    const json = await response.json();
    setData(json.classFeedData[moduleId.toString()]);
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-start bg-white p-6 ml-6">
      <div className="w-[762px] flex flex-col">

        {/* HEADER SECTION */}
        <div className="bg-white border border-[#E1E1E1] rounded-2xl overflow-hidden mb-6">

          {/* Banner Image with Overlays */}
          <div className="relative h-[200px]">
            <img
              src={data.image}
              className="w-full h-full object-cover"
              alt="banner"
            />

            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-opacity-30"></div>

            {/* Floating Date + Time Box (Top Right) */}
            <div className="absolute top-0 right-0 bg-white/75 bg-opacity-75 shadow-md rounded-lg px-4 py-2 rounded-tr-[10px] rounded-bl-[10px]">
              <p className="font-mada font-normal text-[14px] leading-[24px]">
                Start Date: {data.startDate}
              </p>
              <p className="font-mada font-normal text-[14px] leading-[24px]">
                Timings: {data.timings}
              </p>
            </div>

            {/* Batch Name and Info (Bottom Left) */}
            <div className="absolute bottom-4 left-6">
              <h2 className="text-[28px] font-bold text-white mb-1">{data.batchName}</h2>
              <p className="text-sm text-white">
                Batch Name: <span className="font-semibold">Batch No. {data.batchNo}</span>
              </p>
            </div>

            {/* Participants (Bottom Right) */}
            <div className="absolute bottom-4 right-6 flex flex-col items-end gap-2">
              <div className="flex -space-x-2">
                {data.participants.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    alt="participant"
                  />
                ))}
              </div>

              <button
                onClick={onShowPeople}
                className="text-sm font-medium text-white hover:underline cursor-pointer transition-all"
              >
                Show all people
              </button>
            </div>
          </div>
        </div>

        {/* CLASS FEED HEADER */}
        <div className="flex justify-between items-center bg-white py-3 px-8 mb-4 rounded-lg border border-[#E1E1E1]">
          <h1 className="text-[32px] font-bold text-black">Class Feed</h1>

          {/* Dropdown Filter */}
          <div className="flex items-center bg-[#EFEFEF] w-[179px] pr-4 rounded-xl">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex-1 bg-transparent py-2.5 pl-5 text-base text-[#5E5E5E] focus:outline-none"
            >
              <option>All</option>
              <option>Assignments</option>
              <option>Announcements</option>
              <option>Materials</option>
              <option>Interviews</option>
            </select>
          </div>
        </div>

        {/* FEED LIST */}
        <div className="relative">
          <div className="bg-white px-5 border border-[#E1E1E1]">
            {data.feed.map((item) => (
              <div
                key={item.id}
                className="flex items-center bg-white py-[18px] px-6 mt-5 mb-3 gap-[17px] 
                           rounded-lg border border-[#E1E1E1]"
              >
                {/* ICON */}
                <div className="w-[43px] h-11 flex items-center justify-center">
                  <img
                    src={item.icon}
                    className="w-10 h-10 object-contain"
                    alt="feed-icon"
                  />
                </div>

                {/* TEXT CONTENT */}
                <div className="flex flex-col w-[613px]">
                  <span className="text-black text-base">
                    <span className="font-semibold">{item.author}</span> {item.action}{" "}
                    <span className="font-semibold">{item.title}</span>
                  </span>

                  <span className="text-[#5E5E5E] text-sm mt-2">{item.date}</span>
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