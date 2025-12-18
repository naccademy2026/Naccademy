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
  const [comments, setComments] = useState<string[]>(["This is a sample class comment."]);

  const [showPrivateCommentInput, setShowPrivateCommentInput] = useState(false);
  const [privateCommentText, setPrivateCommentText] = useState("");
  const [privateComments, setPrivateComments] = useState<string[]>(["This is a sample private comment."]);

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

  const handlePostComment = () => {
    if (commentText.trim() === "") return;
    setComments((prev) => [...prev, commentText]);
    setCommentText("");
    setShowCommentInput(false);
  };

  const handlePostPrivateComment = () => {
    if (privateCommentText.trim() === "") return;
    setPrivateComments((prev) => [...prev, privateCommentText]);
    setPrivateCommentText("");
    setShowPrivateCommentInput(false);
  };

  return (
    <div className="flex w-full bg-[#F7F7F7] p-8 gap-2 relative">

      {/* LEFT CONTENT (auto width) */}
      <div className="flex flex-col flex-1 gap-4 mt-6">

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

          <ul className="list-disc pl-6 text-[14px] text-gray-700">
            {assignment.instructions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="flex gap-4 mt-2 flex-wrap">
            {assignment.files.map((file, idx) => (
              <div key={idx} className="w-[330px] h-[82px] bg-white border border-[#E1E1E1] rounded-[8px] flex justify-between items-center pl-[16px]">
                <div className="flex flex-col">
                  <p className="text-[14px] font-medium">{file.name}</p>
                  <p className="text-[12px] text-gray-500">{file.type}</p>
                </div>

                <div className="w-[80px] h-[76px] rounded-[8px] overflow-hidden border">
                  <img src={assignment.image} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CLASS COMMENTS */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-4">

          <h3 className="text-[16px] font-semibold">Class Comments</h3>

          <div className="w-full border-b border-[#E1E1E1]">
            <div className="flex items-center gap-3 h-[44px]">
              <FiMessageSquare size={18} className="text-gray-600 ml-1" />
              <button
                onClick={() => setShowCommentInput(true)}
                className="text-[14px] underline text-[#0A2B5E]"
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
                <button onClick={() => setShowCommentInput(false)} className="text-sm text-gray-500">
                  Cancel
                </button>

                <button
                  onClick={handlePostComment}
                  className="bg-[#0A2B5E] text-white rounded-full px-5 py-1 text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          )}

          {/* Display Comments */}
          <div className="flex flex-col gap-3 mt-2">
            {comments.map((comment, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <p className="text-sm text-gray-700">{comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-[290px] flex flex-col gap-[16px] mt-6">

        {/* Your Work */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-[16px]">
          <h3 className="text-[20px] font-semibold">Your Work</h3>

          <button
            onClick={() => setShowUpload(true)}
            className="w-full h-[40px] border border-[#031D4F] rounded-full text-[14px] text-[#031D4F] font-medium flex items-center justify-center hover:bg-[#031D4F] hover:text-white"
          >
            + Add
          </button>
        </div>

        {/* PRIVATE COMMENT */}
        <div className="bg-white rounded-[8px] border border-[#E1E1E1] p-[24px] shadow-sm flex flex-col gap-[12px]">

          <h3 className="text-[20px] font-medium">Private Comment</h3>

          {!showPrivateCommentInput && (
            <div className="w-full h-[44px] border-b border-[#E1E1E1] flex items-center gap-[14px]">
              <FiMessageSquare size={19} className="text-black" />
              <button
                onClick={() => setShowPrivateCommentInput(true)}
                className="text-[14px] text-[#0A2B5E] underline whitespace-nowrap"
              >
                Add comment to Sreeraj K
              </button>
            </div>
          )}

          {showPrivateCommentInput && (
            <div className="w-full mt-2">
              <textarea
                value={privateCommentText}
                onChange={(e) => setPrivateCommentText(e.target.value)}
                className="w-full border rounded-lg p-3 text-sm"
                rows={3}
                placeholder="Write a private comment..."
              />

              <div className="flex justify-end mt-3 gap-4">
                <button onClick={() => setShowPrivateCommentInput(false)} className="text-sm text-gray-600">
                  Cancel
                </button>

                <button
                  onClick={handlePostPrivateComment}
                  className="bg-[#0A2B5E] text-white rounded-full px-6 py-1 text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          )}

          {/* Display Private Comments */}
          <div className="flex flex-col gap-3 mt-2">
            {privateComments.map((comment, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <p className="text-sm text-gray-700">{comment}</p>
              </div>
            ))}
          </div>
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
                  src={assignment.image}
                  className="w-48 object-contain bg-gray-200 rounded-md"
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