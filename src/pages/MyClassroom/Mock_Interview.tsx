import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

/* MESSAGE ICON (19px × 18.54px EXACT Figma size) */
const MessageIcon = () => (
  <svg 
    width="19" 
    height="19" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#000000" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

interface FileItem {
  name: string;
  type: string;
  image: string;
}

interface MockInterview {
  id: number;
  title: string;
  description: string[];
  questionFile: FileItem;
  referenceFile: FileItem;
}

const MockInterviewDetails: React.FC = () => {
  const { id } = useParams();
  const interviewId = Number(id);
  const navigate = useNavigate();

  const [data, setData] = useState<MockInterview | null>(null);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => {
        const found = json.mockInterviews.find((item: any) => item.id === interviewId);
        setData(found ?? null);
      });
  }, [interviewId]);

  if (!data) return <div className="p-10 text-lg">Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] flex justify-center py-10">
      <div className="flex gap-6 w-[1100px]">

        {/* LEFT SECTION */}
        <div className="w-[762px] flex flex-col gap-6">

          {/* HEADER */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-sm">
            <button
              onClick={() => navigate(-1)}
              className="text-[#031D4F] underline text-[14px] mb-2"
            >
              ← Back
            </button>

            <h2 className="text-[20px] font-semibold leading-[26px] mb-1">
              {data.title}
            </h2>

            <p className="text-[14px] flex items-center gap-1 text-[#5E5E5E]">
              <span className="font-medium">Aiswarya K</span>
              <span className="text-[#9A9A9A]">•</span>
              <span className="text-[#9A9A9A]">2hrs ago</span>
            </p>
          </div>

          {/* MAIN CONTENT */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-sm">
            <h3 className="text-[18px] font-semibold mb-4">Before the Interview</h3>

            <ul className="list-disc ml-6 text-[15px] leading-7 mb-6">
              {data.description.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>

            {/* FILE BOXES */}
            <div className="flex gap-4">

              {/* QUESTION */}
              <div className="w-[345px] h-[82px] bg-white border border-[#E5E7EB] rounded-[8px] shadow-sm flex overflow-hidden">
                <div className="flex flex-col justify-center pl-4 flex-1">
                  <p className="text-[16px] font-semibold">{data.questionFile.name}</p>
                  <p className="text-[12px] text-[#5E5E5E]">{data.questionFile.type}</p>
                </div>
                <img src={data.questionFile.image} className="w-[85.66px] h-full object-cover rounded-r-[8px]" />
              </div>

              {/* REFERENCE */}
              <div className="w-[345px] h-[82px] bg-white border border-[#E5E7EB] rounded-[8px] shadow-sm flex overflow-hidden">
                <div className="flex flex-col justify-center pl-4 flex-1">
                  <p className="text-[16px] font-semibold">{data.referenceFile.name}</p>
                  <p className="text-[12px] text-[#5E5E5E]">{data.referenceFile.type}</p>
                </div>
                <img src={data.referenceFile.image} className="w-[85.66px] h-full object-cover rounded-r-[8px]" />
              </div>

            </div>
          </div>

          {/* PRIVATE COMMENT SECTION */}
          <div className="w-[762px] bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-sm">
            <h3 className="text-[20px] font-medium mb-3">Private Comment</h3>

            {!showCommentBox && (
              <div className="flex items-center gap-2">

                {/* EXACT Figma ICON */}
                <MessageIcon />

                {/* Add comment text */}
                <button
                  onClick={() => setShowCommentBox(true)}
                  className="text-[20px] underline text-[#5E5E5E] font-medium"
                >
                  Add comment
                </button>
              </div>
            )}

            {/* COMMENT BOX */}
            {showCommentBox && (
              <div className="mt-4">

                {/* TEXTAREA */}
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full h-[100px] border border-[#D1D5DB] rounded-lg p-3 text-[16px] outline-none"
                />

                <div className="flex justify-end items-center gap-6 mt-3">

                  {/* CANCEL */}
                  <button
                    onClick={() => {
                      setCommentText("");
                      setShowCommentBox(false);
                    }}
                    className="text-[18px] text-[#4B5563] hover:underline"
                  >
                    Cancel
                  </button>

                  {/* POST */}
                  <button
                    disabled={!commentText.trim()}
                    className="px-6 py-2 bg-[#002D74] text-white text-[18px] rounded-full disabled:opacity-40"
                  >
                    Post
                  </button>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[306px]">
          <div className="w-[306px] bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-sm">
            <h3 className="text-[24px] font-semibold mb-4">Interview Status</h3>

            <button className="w-[258px] h-[40px] border border-[#CFCFCF] rounded-full text-[20px] text-[#5E5E5E] mb-4">
              Not Attended
            </button>

            <button className="w-[258px] h-[40px] bg-[#002D74] rounded-full text-white text-[20px]">
              Mark Attended
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MockInterviewDetails;
