import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiMessageSquare } from "react-icons/fi";

interface NotesFile {
  name: string;
  type: string;
  image: string;
}

const placeholderImage = "/images/profile.png";

const normalizePath = (p?: string) => {
  if (!p) return placeholderImage;
  return p.startsWith("/") ? p : `/${p}`;
};

const Class_Notes: React.FC = () => {
  const { assignmentId } = useParams<{ assignmentId: string }>();

  const [data, setData] = useState<any>(null);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => {
        const notes = json.assignments.find(
          (a: any) => a.id === Number(assignmentId)
        );
        setData(notes ?? null);
      })
      .catch(() => setData(null));
  }, [assignmentId]);

  if (!data) return <div className="p-6">Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] py-2 flex justify-center">
      {/* MAIN WRAPPER */}
      <div
        className="
          w-full max-w-[1200px]
          flex flex-col gap-4
          px-3 sm:px-4 md:px-6 lg:px-10
          mt-4 sm:mt-6
        "
      >
        {/* ================= HEADER ================= */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-4 sm:p-6 flex items-center gap-4">
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 43,
              height: 44,
              borderRadius: 52,
              background: "#FFE89C",
            }}
          >
            <img
              src={normalizePath("/icons/Icon3.svg")}
              className="w-[24px] h-[24px]"
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-mada font-normal text-[20px] leading-[100%] tracking-[0] text-black">
              {data.title}
            </p>
            <p className="font-mada font-normal text-[14px] leading-[8px] tracking-[-0.1px] text-black ">
              Ahanaa Das • 2hrs ago
            </p>
          </div>
        </div>

        {/* ================= NOTES ================= */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-4 sm:p-6 flex flex-col gap-4">
          <p className="
    font-mada
    font-normal
    text-[16px]
    leading-[100%]
    tracking-[0]
    text-black
  ">
            Please refer the following notes:
          </p>

          {/* FILE CARDS */}
          <div className="flex gap-4 flex-wrap">
            {data.files?.map((file: NotesFile, index: number) => (
              <div
                key={index}
                className="
                  w-full sm:w-[48%] lg:w-[499px]
                  h-[82px]
                  flex items-center
                  rounded-lg bg-white
                  border border-[#E1E1E1]
                  pl-4
                "
              >
                <div className="flex flex-col gap-2">
                  <p className="font-mada font-normal text-[20px] leading-[100%] tracking-[0]text-black">
                    {file.name}  
                  </p>
                  <p className="font-mada font-normal text-[14px] leading-[8px] tracking-[-0.1px] text-[#9CA3AF]">
                    {file.type}
                  </p>
                </div>

                <img
                  src={normalizePath(file.image)}
                  className="ml-auto rounded-lg w-[86px] h-[80px] object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ================= COMMENTS ================= */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-4 sm:p-6 flex flex-col gap-3">
          <p className="
    font-mada
    font-medium
    text-[20px]
    leading-[100%]
    tracking-[0]
    text-black
  ">
            Class Comments
          </p>

          {!showCommentInput && (
            <div className="flex items-center gap-2">
              <FiMessageSquare size={18} />
              <button
                onClick={() => setShowCommentInput(true)}
                className="
    font-mada
    font-normal
    text-[20px]
    leading-[100%]
    tracking-[0]
    text-black
    underline
    underline
  "
              >
                Add comment
              </button>
            </div>
          )}

          {showCommentInput && (
            <>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full border rounded-lg p-3 text-[14px]"
                rows={4}
              />

              <div className="flex justify-end gap-4">
                <button
                  className="text-[14px]"
                  onClick={() => setShowCommentInput(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full text-[14px]"
                  onClick={() => {
                    if (commentText.trim()) {
                      setComments([...comments, commentText]);
                      setCommentText("");
                      setShowCommentInput(false);
                    }
                  }}
                >
                  Post
                </button>
              </div>
            </>
          )}

          {comments.map((c, i) => (
            <p key={i} className="border-b pb-2 text-[14px]">
              {c}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Class_Notes;
