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
    <div className="flex w-full bg-[#F7F7F7] p-8 gap-2 relative">

      {/* LEFT CONTENT */}
      <div className="flex flex-col flex-1 gap-4 mt-2">

        {/* HEADER */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex gap-4">
          <img src="/icons/Icon1.svg" className="w-[43px] h-[44px]" />

          <div>
            <h2 className="text-[20px] font-semibold">{assignment.title}</h2>
            <p className="text-sm text-gray-600 mt-2">
              Due date: <span className="font-semibold">{assignment.due_date}</span>
            </p>
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-4">
          <div className="flex justify-between">
            <span className="text-[16px] font-semibold">Please submit the following</span>
            <span className="text-[16px] font-semibold">Due date: {assignment.due_date}</span>
          </div>

          <ul className="list-disc pl-6 text-[14px] text-gray-700 leading-6">
            {assignment.instructions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* FILE CARDS */}
          <div className="flex gap-4 mt-2 flex-wrap">
            {assignment.files.map((file, idx) => (
              <div
                key={idx}
                className="w-[330px] bg-white border border-[#E1E1E1]
                           rounded-[8px] flex justify-between items-stretch pl-[16px]"
              >
                {/* LEFT TEXT */}
                <div className="flex flex-col justify-center">
                  <p className="text-[14px] font-medium">{file.name}</p>
                  <p className="text-[12px] text-gray-500">{file.type}</p>
                </div>

                {/* RIGHT IMAGE – TOUCHES TOP & BOTTOM */}
                <div className="w-[80px] h-full rounded-[8px] overflow-hidden border">
                  <img
                    src={assignment.image}
                    alt="Assignment"
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CLASS COMMENTS */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-4">
          <h3 className="text-[16px] font-semibold">Class Comments</h3>

          <div className="w-full">
            <div className="flex items-center gap-3 h-[44px]">
              <FiMessageSquare size={18} className="text-gray-600 ml-1" />
              <button
                onClick={() => setShowCommentInput(true)}
                className="text-[14px] text-black border-b-2 border-black pb-[2px] font-medium"
              >
                Add comment
              </button>
            </div>
          </div>

          {showCommentInput && (
            <div>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full border rounded-lg p-3 text-sm"
                rows={3}
                placeholder="Write a comment..."
              />

              <div className="flex justify-end mt-3 gap-4">
                <button
                  onClick={() => setShowCommentInput(false)}
                  className="text-sm text-gray-500"
                >
                  Cancel
                </button>

                <button
                  className="bg-[#0A2B5E] text-white rounded-full px-5 py-1 text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-[290px] flex flex-col gap-[16px] mt-2">

        {/* YOUR WORK */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-[16px]">
          <h3 className="text-[20px] font-semibold">Your Work</h3>

          <button
            onClick={() => setShowUpload(true)}
            className="w-full h-[40px] border border-[#031D4F] rounded-full
                       text-[14px] text-[#031D4F] font-medium
                       flex items-center justify-center
                       hover:bg-[#031D4F] hover:text-white"
          >
            + Add
          </button>
        </div>

        {/* PRIVATE COMMENT */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-[12px]">
          <h3 className="text-[20px] font-medium">Private Comment</h3>

          {!showPrivateCommentInput && (
            <div className="w-full h-[44px] flex items-center gap-[14px]">
              <FiMessageSquare size={19} />
              <button
                onClick={() => setShowPrivateCommentInput(true)}
                className="text-[14px] text-black border-b-2 border-black pb-[2px] font-medium"
              >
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
                placeholder="Write a private comment..."
              />

              <div className="flex justify-end mt-3 gap-4">
                <button
                  onClick={() => setShowPrivateCommentInput(false)}
                  className="text-sm text-gray-600"
                >
                  Cancel
                </button>

                <button
                  className="bg-[#0A2B5E] text-white rounded-full px-6 py-1 text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* UPLOAD MODAL */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[420px] rounded-2xl p-6 relative shadow-xl">
            <button
              onClick={() => setShowUpload(false)}
              className="absolute top-4 right-4 text-gray-400 text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-6 text-center">Upload</h2>

            <div className="flex justify-center mb-6">
              {assignment.image && (
                <img
                  src="/images/resource_image1.svg"
                    alt="Upload illustration"
                  className="w-[220px] h-[220px] object-contain"
                />
              )}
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