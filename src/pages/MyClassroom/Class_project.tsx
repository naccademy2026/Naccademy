import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiMessageSquare } from "react-icons/fi";

interface AssignmentFile {
  name: string;
  type: string;
}

interface Assignment {
  id: number;
  title: string;
  due_date: string;
  instructions: string[];
  files: AssignmentFile[];
  image?: string;
}

const Class_Project: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId: string }>();

  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [loading, setLoading] = useState(true);

  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");

  const [showPrivateCommentInput, setShowPrivateCommentInput] = useState(false);
  const [privateCommentText, setPrivateCommentText] = useState("");

  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.assignments.find(
          (item: Assignment) => item.id === Number(assignmentId)
        );
        setAssignment(found ?? null);
        setLoading(false);
      });
  }, [assignmentId]);

  if (loading || !assignment) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row w-full bg-[#F7F7F7] p-4 lg:p-8 gap-4">

      {/* LEFT CONTENT */}
      <div className="flex flex-col w-full lg:flex-1 gap-4">

        {/* HEADER – FIRST UI */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] px-4 py-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">

            <div className="flex items-start gap-4">
              <img
                src="/icons/Icon1.svg"
                className="w-[43px] h-[44px] flex-shrink-0"
                alt="icon"
              />

              <div className="flex flex-col">
                <h2
                  className="text-black"
                  style={{
                    fontFamily: "Mada",
                    fontWeight: 400,
                    fontSize: "20px",
                    lineHeight: "100%",
                  }}
                >
                  Class Project
                </h2>

                <span
                  className="mt-1 text-gray-500"
                  style={{
                    fontFamily: "Mada",
                    fontSize: "13px",
                  }}
                >
                  Sreeraj K · 2 days ago
                </span>
              </div>
            </div>

            <div
              className="text-right flex-shrink-0"
              style={{
                fontFamily: "Mada",
                fontSize: "14px",
                fontWeight: 400,
              }}
            >
              Due date:
              <br />
              <span className="font-medium">{assignment.due_date}</span>
            </div>
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-center">
            <span
              className="text-[20px] text-black"
              style={{ fontFamily: "Mada", fontWeight: 400 }}
            >
              Please submit the following
            </span>
          </div>

          <ul
            className="list-disc pl-6 text-[16px] text-black space-y-2"
            style={{ fontFamily: "Mada", fontWeight: 400 }}
          >
            {assignment.instructions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="flex gap-4 flex-wrap mt-2">
            {assignment.files.map((file, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[48%] lg:w-[330px] bg-white border border-[#E1E1E1] rounded-[8px] flex justify-between items-stretch pl-4"
              >
                <div className="flex flex-col justify-center py-4">
                  <p
                    className="text-black"
                    style={{
                      fontFamily: "Mada",
                      fontWeight: 400,
                      fontSize: "20px",
                      lineHeight: "100%",
                    }}
                  >
                    {file.name}
                  </p>
                  <p
                    className="text-gray-500"
                    style={{
                      fontFamily: "Mada",
                      fontWeight: 400,
                      fontSize: "12px",
                    }}
                  >
                    {file.type}
                  </p>
                </div>

                <div className="w-[80px] h-full rounded-[8px] overflow-hidden border">
                  <img
                    src={assignment.image}
                    alt="Assignment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CLASS COMMENTS – FUNCTIONALITY KEPT */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-6 shadow-sm flex flex-col gap-4">
          <h3
            className="text-black"
            style={{
              fontFamily: "Mada",
              fontWeight: 500,
              fontSize: "20px",
            }}
          >
            Class Comments
          </h3>

          <div className="flex items-center gap-3 h-[44px]">
            <FiMessageSquare size={18} />
            <button
              onClick={() => setShowCommentInput(true)}
              className="text-black underline"
              style={{
                fontFamily: "Mada",
                fontWeight: 400,
                fontSize: "20px",
              }}
            >
              Add comment
            </button>
          </div>

          {showCommentInput && (
            <div>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full border rounded-lg p-3 text-sm"
                rows={3}
              />

              <div className="flex justify-end mt-3 gap-4">
                <button
                  onClick={() => setShowCommentInput(false)}
                  className="text-sm text-gray-500"
                >
                  Cancel
                </button>
                <button className="bg-[#0A2B5E] text-white rounded-full px-5 py-1 text-sm">
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL – FUNCTIONALITY KEPT */}
      <div className="w-full lg:w-[290px] flex flex-col gap-4">

        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-6 shadow-sm flex flex-col gap-4">
          <h3
            className="text-black"
            style={{
              fontFamily: "Mada",
              fontWeight: 600,
              fontSize: "24px",
            }}
          >
            Your Work
          </h3>

          <button
            onClick={() => setShowUpload(true)}
            className="w-full h-[40px] border border-[#031D4F] rounded-full text-[#031D4F] font-medium"
          >
            + Add
          </button>
        </div>

        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-6 shadow-sm flex flex-col gap-3">
          <h3 className="text-black"style={{fontFamily: "Mada",fontWeight: 500,fontSize: "20px",lineHeight: "100%",letterSpacing: "0%",}}>Private Comment</h3>
         {!showPrivateCommentInput && (
            <div className="flex items-center gap-3 h-[44px]">
              <FiMessageSquare size={18} />
              <button
                onClick={() => setShowPrivateCommentInput(true)}
                className="text-black underline"style={{fontFamily: "Mada",fontWeight: 400,fontSize: "20px",lineHeight: "100%",letterSpacing: "0%",}}>
                Add comment
              </button>
            </div>
          )}

          {showPrivateCommentInput && (
            <div>
              <textarea
                value={privateCommentText}
                onChange={(e) => setPrivateCommentText(e.target.value)}
                className="w-full border rounded-lg p-3 text-sm"
                rows={3}
              />

              <div className="flex justify-end mt-3 gap-4">
                <button
                  onClick={() => setShowPrivateCommentInput(false)}
                  className="text-sm text-gray-500"
                >
                  Cancel
                </button>
                <button className="bg-[#0A2B5E] text-white rounded-full px-6 py-1 text-sm">
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* UPLOAD MODAL – FUNCTIONALITY KEPT */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[420px] rounded-2xl p-6 relative">
            <button
              onClick={() => setShowUpload(false)}
              className="absolute top-4 right-4 text-gray-400 text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-6 text-center">Upload</h2>

            <div className="flex justify-center mb-6">
              <img
                src="/images/resource_image1.svg"
                alt="Upload"
                className="w-[220px] h-[220px] object-contain"
              />
            </div>

            <button className="w-full bg-[#0A2B5E] text-white rounded-full py-2 text-sm font-medium">
              Browse files
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Class_Project;
