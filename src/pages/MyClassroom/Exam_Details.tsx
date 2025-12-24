import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiMessageSquare } from "react-icons/fi";

interface FileItem {
  name: string;
  type: string;
  image?: string;
}

interface AssignmentData {
  id: number;
  title?: string;
  due_date?: string;
  instructions: string[];
  files: FileItem[];
  image?: string;
}

const Exam_Details: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId: string }>();
  
  const [data, setData] = useState<{ assignments: AssignmentData[] } | null>(null);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setData({ assignments: [] }));
  }, []);

  if (!data) return <div className="p-10">Loading...</div>;

  const exam = data.assignments.find((a) => a.id === Number(assignmentId));
  if (!exam) return <div className="p-10">Assignment not found</div>;

  const getFileImage = (file: FileItem) => {
    if (file.image) return file.image;
    if (exam.image) return exam.image;
    return "/icons/default-image.png";
  };

  return (
    <div className="flex w-full bg-[#F5F5F5] p-6 gap-2 min-h-screen">
      {/* LEFT CONTENT */}
      <div className="flex flex-col flex-1 gap-4">

        {/* ================= HEADER WITH ICON ================= */}
        <div className="bg-white rounded-[8px] p-[24px] shadow-sm flex items-center gap-[16px]">

          {/* ROUND ICON – EXACT LIKE SECOND IMAGE */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 44,
              height: 44,
              borderRadius: 52,
              background: "#FFE89C",
            }}
          >
            {/* INLINE SVG – ALWAYS VISIBLE */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="#0A2B5E"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="8" r="3" />
              <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            </svg>
          </div>

          {/* TITLE + META */}
          <div className="flex flex-col">
            <h2 className="text-[20px] font-semibold">
              {exam.title ?? "Mock Interview 1"}
            </h2>
            <p className="text-[12px] text-gray-600">
              Aiswarya K · 2hrs ago
            </p>
          </div>

          
        </div>

        {/* ================= BEFORE EXAM ================= */}
        <div className="bg-white rounded-[8px] p-[24px] shadow-sm flex flex-col gap-3">
          <h3 className="font-mada text-[20px] font-normal leading-[100%] text-black mb-2">Before the interview</h3>

          <ul className="list-disc pl-6 font-mada text-[16px] font-normal leading-[150%] text-gray-700 space-y-0">
            {exam.instructions.map((item, idx) => (
              <li key={idx} className="m-0 p-0">{item}</li>
            ))}
          </ul>

          {/* RESOURCE CARDS */}
          <div className="flex flex-wrap gap-4">
            {exam.files.map((file, idx) => (
              <div
                key={idx}
                className="w-[499.5px] border border-[#E1E1E1]
             rounded-lg bg-white flex items-stretch pl-4"
              >
                <div className="flex flex-col">
                  <p className="text-[14px] font-medium">{file.name}</p>
                  <p className="text-[12px] text-gray-500">{file.type}</p>
                </div>

                <div className="ml-auto w-[80px] h-full rounded-[8px] overflow-hidden border">
                  <img
                    src={getFileImage(file)}
                    alt={file.name}
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= COMMENTS ================= */}
        <div className="bg-white rounded-[8px] p-[24px] shadow-sm flex flex-col gap-4">
          <h3 className="font-mada text-[20px] font-medium leading-[100%] text-black">Class Comments</h3>

          {!showCommentBox && (
            <div className="flex items-center gap-[10px]">
              <FiMessageSquare size={18} className="text-gray-600" />
              <button
                onClick={() => setShowCommentBox(true)}
                className="text-[14px]
    text-black
    border-b-2
    border-[#0A2B5E]
    pb-[2px]
    font-medium
    hover:text-[#031D4F]
    hover:border-[#031D4F]
  "
              >
                Add comment
              </button>
            </div>
          )}

          {showCommentBox && (
            <div className="flex flex-col gap-4">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="w-full h-[120px] border rounded-[8px] p-3 text-[14px]"
              />

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setCommentText("");
                    setShowCommentBox(false);
                  }}
                  className="text-gray-600 text-[14px]"
                >
                  Cancel
                </button>

                <button
                  disabled={!commentText.trim()}
                  onClick={() => {
                    setCommentText("");
                    setShowCommentBox(false);
                  }}
                  className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Exam_Details;