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

  const [data, setData] = useState<{ assignments: AssignmentData[] } | null>(
    null
  );
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setData({ assignments: [] }));
  }, []);

  if (!data) return <div className="p-6">Loading...</div>;

  const exam = data.assignments.find(
    (a) => a.id === Number(assignmentId)
  );
  if (!exam) return <div className="p-6">Assignment not found</div>;

  const getFileImage = (file: FileItem) => {
    if (file.image) return file.image;
    if (exam.image) return exam.image;
    return "/icons/default-image.png";
  };

  return (
    <div
      className="
        flex w-full bg-[#F5F5F5]
        p-3 sm:p-4 md:p-6
        gap-4 min-h-screen
      "
    >
      {/* LEFT CONTENT */}
      <div className="flex flex-col w-full gap-4">
        {/* ================= HEADER ================= */}
        <div className="bg-white rounded-[8px] p-4 sm:p-6 shadow-sm flex gap-4">
          {/* ICON */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 44,
              height: 44,
              borderRadius: 52,
              background: "#FFE89C",
            }}
          >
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

          {/* TITLE */}
          <div className="flex flex-col">
            <span
               className="text-black"
                   style={{
                    fontFamily: "Mada",
                    fontWeight: 400,
                    fontSize: "20px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                      }}> Exam Details
             </span>
            <span className="text-black"
                          style={{
                     fontFamily: "Mada",
                     fontWeight: 400,
                     fontSize: "14px",
                     lineHeight: "30px",
                     letterSpacing: "-0.5px",
                     }}>Aiswarya K · 2hrs ago
            </span>
          </div>
        </div>

        {/* ================= BEFORE EXAM ================= */}
        <div className="bg-white rounded-[8px] p-4 sm:p-6 shadow-sm flex flex-col gap-3">
          <span
  style={{
    fontFamily: "Mada",
    fontWeight: 400,
    fontSize: "20px",
    lineHeight: "100%",
    letterSpacing: "0%",
    color: "#000000",
    display: "block",
    marginBottom: "12px",
  }}
>
  Before the exam
</span>

          <ul className="list-disc pl-6 text-[16px] leading-[100%] text-black space-y-2
max-w-full
  "
  style={{
    fontFamily: "Mada",
    fontWeight: 400,
  }}>
            {exam.instructions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          {/* RESOURCE CARDS */}
          <div className="flex flex-wrap gap-4">
            {exam.files.map((file, idx) => (
              <div
                key={idx}
                className="
                  w-full md:w-[48%] lg:w-[499px]
                  border border-[#E1E1E1]
                  rounded-lg bg-white
                  flex items-stretch pl-4
                "
              >
                <div className="flex flex-col justify-center py-4">
                  <p className="text-black"
  style={{
    fontFamily: "Mada",
    fontWeight: 400,
    fontSize: "20px",
    lineHeight: "100%",
    letterSpacing: "0%",
  }}
>
                    {file.name}
                  </p>
                  <p style={{fontFamily: "Mada",fontWeight: 400,fontSize: "14px",lineHeight: "8px",letterSpacing: "-0.1px",color: "#5F5F5F",marginTop: "4px",}}>
                    {file.type}
                  </p>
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
        <div className="bg-white rounded-[8px] p-4 sm:p-6 shadow-sm flex flex-col gap-4">
          <span
  style={{
    fontFamily: "Mada",
    fontWeight: 500,
    fontSize: "20px",
    lineHeight: "100%",
    letterSpacing: "0%",
    color: "#000000",
    display: "block",
    marginBottom: "12px",
  }}
>
  Class Comments
</span>

          {!showCommentBox && (
            <div className="flex items-center gap-2">
              <FiMessageSquare size={18} className="text-gray-600" />
              <button
                onClick={() => setShowCommentBox(true)}
                className="font-mada
                          font-normal
                          text-[20px]
                          leading-[100%]
                          text-black
                          underline"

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
                className="w-full h-[100px] sm:h-[120px] border rounded-[8px] p-3 text-[14px]"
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
                  className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full text-[14px]"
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
