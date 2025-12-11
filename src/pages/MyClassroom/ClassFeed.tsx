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
  onProjectClick?: (id: number) => void;
  onExamClick?: (id: number) => void;
  onNotesClick?: (id: number) => void;
  onMockClick?: (id: number) => void;
  onShowPeople?: () => void;
}

const ClassFeed: React.FC<ClassFeedProps> = ({
  moduleId,
  onBack,
  onProjectClick,
  onExamClick,
  onNotesClick,
  onMockClick,
  onShowPeople,
}) => {
  const [data, setData] = useState<ClassFeedData | null>(null);
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    fetchData();
  }, [moduleId]);

  const fetchData = async () => {
    const res = await fetch("/MyClassrooms.json");
    const json = await res.json();
    setData(json.classFeedData[moduleId.toString()]);
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-start bg-white p-6 ml-6">
      <div className="w-[762px] flex flex-col">
        {/* HEADER */}
        <div className="bg-white border border-[#E1E1E1] rounded-2xl overflow-hidden mb-6">
          <div className="relative h-[200px]">
            <img src={data.image} className="w-full h-full object-cover" alt="banner" />

            <div className="absolute top-0 right-0 bg-white/80 shadow-md px-4 py-2 rounded-bl-lg rounded-tr-lg">
              <p className="text-[14px]">Start Date: {data.startDate}</p>
              <p className="text-[14px]">Timings: {data.timings}</p>
            </div>

            <div className="absolute bottom-4 left-6">
              <h2 className="text-[28px] font-bold text-white">{data.batchName}</h2>
              <p className="text-white">
                Batch Name: <span className="font-semibold">Batch No. {data.batchNo}</span>
              </p>
            </div>

            <div className="absolute bottom-4 right-6 flex flex-col items-end gap-2">
              <div className="flex -space-x-2">
                {data.participants.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="w-9 h-9 rounded-full border-2 border-white"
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

        {/* FEED HEADER */}
        <div className="flex justify-between items-center bg-white py-3 px-8 rounded-lg mb-4 border border-[#E1E1E1]">
          <h1 className="text-[32px] font-bold">Class Feed</h1>

          <div className="flex items-center bg-[#EFEFEF] rounded-xl w-[179px] pr-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent flex-1 py-2 pl-4 text-[#5E5E5E] focus:outline-none"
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
        <div className="bg-white px-5 border border-[#E1E1E1] rounded-xl">
          {data.feed.map((item) => (
            <div
              key={item.id}
              className="flex items-center py-[18px] px-6 mt-5 gap-[17px] cursor-pointer
                rounded-lg border border-[#E1E1E1] hover:bg-gray-50 transition"
              onClick={() => {
                if (item.title.includes("Mock")) {
                  onMockClick?.(item.id);
                  return;
                }

                if (item.title === "Exam Details") {
                  onExamClick?.(item.id);
                  return;
                }

                if (item.title.includes("Notes")) {
                  onNotesClick?.(item.id);
                  return;
                }

                onProjectClick?.(item.id);
              }}
            >
              <img src={item.icon} className="w-10 h-10 object-contain" alt="feed-icon" />

              <div className="flex flex-col w-[613px]">
                <span className="text-base">
                  <strong>{item.author}</strong> {item.action}{" "}
                  <strong>{item.title}</strong>
                </span>

                <span className="text-sm text-[#5E5E5E] mt-2">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ClassFeed;