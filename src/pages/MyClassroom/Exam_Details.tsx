// src/components/Exam_Details.tsx
import React, { useEffect, useState } from "react";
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
  image?: string; // optional page-level image
}

interface ExamDetailsProps {
  assignmentId: number;
  onBack?: () => void;
}

const Exam_Details: React.FC<ExamDetailsProps> = ({ assignmentId, onBack }) => {
  const [data, setData] = useState<{ assignments: AssignmentData[] } | null>(null);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    // load your JSON (same as before)
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setData({ assignments: [] }));
  }, []);

  if (!data) return <div className="p-10">Loading...</div>;

  const exam = data.assignments.find((a) => a.id === assignmentId);
  if (!exam) return <div className="p-10">Assignment not found</div>;

  // helper to get image for a resource card
  const getFileImage = (file: FileItem) => {
    if (file.image) return file.image;
    if (exam.image) return exam.image;
    return "/icons/default-image.png"; // fallback (add this asset or leave)
  };

  return (
    <div className="w-full min-h-screen flex justify-center bg-[#F5F5F5] py-16">
      <div className="w-[762px] flex flex-col gap-8">

        {/* HEADER CARD — updated icon container to match Figma */}
        <div className="w-full bg-white rounded-[8px] h-[82px] px-[24px] flex items-center gap-[18px] shadow-sm">
          <div
            className="w-[43px] h-[44px] rounded-full bg-[#FFE8A9]
                       flex items-center justify-center p-[10px]"
          >
            {/* use Icon2.svg as requested; make sure file exists at /icons/Icon2.svg */}
            <img
              src="/icons/Icon2.svg"
              alt="exam-icon"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <h2 className="text-[20px] leading-[26px] font-normal">Exam Details</h2>
            <p className="text-[12px] text-gray-600 -mt-[2px]">
              {/* if you have author name in JSON use it, else static */}
              Ahana Das · {exam.due_date}
            </p>
          </div>
        </div>

        {/* BEFORE EXAM CARD — matches Figma spacing and no outer border */}
        <div className="bg-white rounded-[8px] p-[24px] flex flex-col gap-[27px] shadow-sm">
          <h3 className="text-[15px] font-semibold">Before the exam</h3>

          {/* long instructions block (fills width, auto height) */}
          <ul className="list-disc pl-6 space-y-1 text-[13px] leading-[20px] text-gray-700">
            {exam.instructions.map((item: string, i: number) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* RESOURCE CARDS — these have border as in Figma */}
          <div className="w-[714px] flex gap-[24px]">
            {exam.files.map((file, idx) => (
              <div
                key={idx}
                className="w-[345px] h-[82px] border border-[#E1E1E1] rounded-lg bg-white flex items-center justify-between px-4 pr-0"
              >
                <div className="flex flex-col">
                  <p className="text-[14px] font-medium">{file.name}</p>
                  <p className="text-[12px] text-gray-500">{file.type}</p>
                </div>

                <div className="w-[85.66px] h-[80px] rounded-[8px] overflow-hidden border ml-4">
                  <img
                    src={getFileImage(file)}
                    alt={file.name}
                    // object-fill/object-cover depending on your image shapes
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COMMENTS SECTION — visuals match Figma (underline button, textarea pop) */}
        <div className="bg-white rounded-[8px] p-[24px] flex flex-col gap-[12px] shadow-sm">
          <h3 className="text-[15px] font-semibold">Class Comments</h3>

          {/* closed state: icon + underlined "Add comment" */}
          {!showCommentBox && (
            <div className="flex items-center gap-[10px]">
              <FiMessageSquare size={18} className="text-gray-600" />

              {/* to match Figma exact underline: use bottom border on text */}
              <button
                onClick={() => setShowCommentBox(true)}
                className="text-[14px] text-gray-600 hover:text-black border-b border-gray-300 w-fit pb-[2px]"
              >
                Add comment
              </button>
            </div>
          )}

          {/* open state: textarea + Cancel / Post aligned right */}
          {showCommentBox && (
            <div className="w-full flex flex-col gap-4">
              <textarea
                placeholder="Write a comment..."
                className="w-full h-[120px] border rounded-[8px] p-3 text-[14px] resize-none"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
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
                  onClick={() => {
                    // currently this demo doesn't persist comments to server.
                    // If you want local display, push to an array state here.
                    setCommentText("");
                    setShowCommentBox(false);
                  }}
                  disabled={commentText.trim() === ""}
                  className="px-6 py-2 rounded-full bg-[#0A2A5F] text-white disabled:opacity-50"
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
