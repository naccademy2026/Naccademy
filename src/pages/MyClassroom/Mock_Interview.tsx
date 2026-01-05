import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

/* MESSAGE ICON – SAME AS BEFORE */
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
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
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
  const { interviewId } = useParams<{ interviewId: string }>();
  const id = Number(interviewId);

  const [data, setData] = useState<MockInterview | null>(null);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => {
        const found = json.mockInterviews.find(
          (item: any) => item.id === id
        );
        setData(found ?? json.mockInterviews[0]);
      })
      .catch((err) => console.error("Fetch Error:", err));
  }, [id]);

  if (!data) return <div className="p-10 text-lg">Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-[#F5F5F5] px-4 sm:px-6 md:px-10 py-6 sm:py-10">
      <div className="flex flex-col lg:flex-row w-full gap-6">

        {/* LEFT SIDE */}
        <div className="flex-1 flex flex-col gap-6">

          {/* ================= HEADER ================= */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-sm">
            <div className="flex items-center gap-4 flex-wrap">

              {/* ROUND ICON */}
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 52,
                  background: "#FFE89C",
                }}
              >
                <img
                  src="/icons/Icon4.svg"
                  alt="Mock Interview"
                  style={{ width: 43, height: 44 }}
                />
              </div>

              {/* TITLE + META */}
              <div>
                <h2 className="font-mada font-normal text-[20px] leading-[100%] tracking-[0] text-black mb-1">
                  {data.title}
                </h2>

                <p className="text-[14px] flex items-center gap-1 text-[#5E5E5E]">
                  <span className="font-medium">Aiswarya K</span>
                  <span className="text-[#9A9A9A]">•</span>
                  <span className="text-[#9A9A9A]">2hrs ago</span>
                </p>
              </div>

            </div>
          </div>

          {/* ================= BEFORE INTERVIEW ================= */}
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-6 shadow-sm  flex flex-col
    gap-[27px]
    w-full">
            <h3 className="font-mada text-[18px] sm:text-[20px] font-normal text-black">
              Before the Interview
            </h3>

            <ul className="
    list-disc
    pl-6
    text-[16px]
    leading-[100%]
    text-black
    space-y-2
  "
  style={{
    fontFamily: "Mada",
    fontWeight: 400,
  }}>
              {data.description.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>

            {/* QUESTION & REFERENCE */}
            <div className="flex flex-col sm:flex-row gap-4">

              {/* QUESTION */}
              <div className="flex-1 h-[82px] bg-white border border-[#E5E7EB] rounded-[8px] shadow-sm flex overflow-hidden">
                <div className="flex flex-col justify-center gap-[6px] pl-4 flex-1">
                  <p className="font-mada font-normal text-[20px] leading-[100%] tracking-[0] text-black">
                    {data.questionFile.name}
                  </p>
                  <p className="font-mada font-normal text-[14px] leading-[8px] tracking-[-0.1px]text-[#5F5F5F]">
                    {data.questionFile.type}
                  </p>
                </div>

                <img
                  src={data.questionFile.image}
                  className="w-[85.66px] h-full object-cover rounded-r-[8px]"
                />
              </div>

              {/* REFERENCE */}
              <div className="flex-1 h-[82px] bg-white border border-[#E5E7EB] rounded-[8px] shadow-sm flex overflow-hidden">
                <div className="flex flex-col justify-center  gap-[6px] pl-4 flex-1">
                  <p className="font-mada font-normal text-[20px] leading-[100%] tracking-[0] text-black">
                    {data.referenceFile.name}
                  </p>
                  <p className="font-mada font-normal text-[14px] leading-[8px] tracking-[-0.1px]text-[#5F5F5F]">
                    {data.referenceFile.type}
                  </p>
                </div>

                <img
                  src={data.referenceFile.image}
                  className="w-[85.66px] h-full object-cover rounded-r-[8px]"
                />
              </div>

            </div>
          </div>

          {/* ================= PRIVATE COMMENT ================= */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-sm">
            <h3 className="font-mada font-medium text-[20px] leading-[100%] tracking-[0] text-black mb-3">Private Comment</h3>

            {!showCommentBox && (
              <div className="flex items-center gap-2">
                <MessageIcon />
                <button
                  onClick={() => setShowCommentBox(true)}
                  className="font-mada font-normal text-[20px] leading-[100%] tracking-[0] text-black underline underline">
                  Add comment
                </button>
              </div>
            )}

            {showCommentBox && (
              <div className="mt-4">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full h-[100px] border border-[#D1D5DB] rounded-lg p-3 text-[16px] outline-none"
                />

                <div className="flex justify-end items-center gap-6 mt-3">
                  <button
                    onClick={() => {
                      setCommentText("");
                      setShowCommentBox(false);
                    }}
                    className="text-[16px] sm:text-[18px] text-[#4B5563]"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={!commentText.trim()}
                    className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="w-full lg:min-w-[280px] lg:max-w-[300px]">
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 shadow-sm">
            <h3 className="font-mada font-semibold text-[24px] leading-[100%] tracking-[0] text-black mb-4">
              Interview Status
            </h3>

            <button className="w-full h-[40px] border border-[#CFCFCF] rounded-full font-mada font-normal text-[20px] leading-[8px]
                              tracking-[0] text-[#5E5E5E]  flex items-center justify-center mb-4">
              Not Attended
            </button>

            <button className="w-full h-[40px] bg-[#002D74] rounded-full font-mada font-normal text-[20px]
                                   leading-[8px] tracking-[0] text-white flex items-center justify-center">
              Mark Attended
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MockInterviewDetails;
