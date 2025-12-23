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
        const notes = json.assignments.find((a: any) => a.id === Number(assignmentId));
        setData(notes ?? null);
      })
      .catch(() => setData(null));
  }, [assignmentId]);

  if (!data) return <div className="p-10">Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] py-2 flex justify-center">

      {/* ⭐ FIXED WRAPPER — NO EXTRA LEFT GAP */}
      <div className="flex flex-col flex-1 gap-4 px-10 mt-6">
        {/* HEADER */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-6 flex items-center gap-4">
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 43,
              height: 44,
              borderRadius: 52,
              background: "#FFE89C",
              padding: 10,
            }}
          >
            <img
              src={normalizePath("/icons/Icon3.svg")}
              style={{ width: 43, height: 44 }}
            />
          </div>

          <div className="flex flex-col">
            <p className="text-[20px] font-semibold">{data.title}</p>
            <p className="text-[14px] text-gray-500">Ahanaa Das • 2hrs ago</p>
          </div>
        </div>

        {/* NOTES */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-6 flex flex-col gap-4">
          <p className="text-[16px] font-medium">
            Please refer the following notes:
          </p>

          <div className="flex gap-4 flex-wrap">
            {data.files?.map((file: NotesFile, index: number) => (
              <div
                key={index}
                className="flex items-center rounded-lg bg-white"
                style={{
                  width: 499.5,
                  height: 82,
                  border: "1px solid #E1E1E1",
                  paddingLeft: 16,
                }}
              >
                <div>
                  <p className="text-[15px] font-medium">{file.name}</p>
                  <p className="text-[12px] text-gray-500">{file.type}</p>
                </div>

                <img
                  src={normalizePath(file.image)}
                  className="ml-auto rounded-lg"
                  style={{ width: 86, height: 80 }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* COMMENTS */}
        <div className="w-full border border-[#E1E1E1] rounded-lg bg-white p-6 flex flex-col gap-3">
          <p className="text-[20px] font-medium">Class Comments</p>

          {!showCommentInput && (
            <div className="flex items-center gap-2">
              <FiMessageSquare size={18} />
              <button
                onClick={() => setShowCommentInput(true)}
                className="text-[14px]
    text-black
    border-b-2
    border-black
    pb-[2px]
    font-medium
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
                className="w-full border rounded-lg p-3"
                rows={4}
              />

              <div className="flex justify-end gap-4">
                <button onClick={() => setShowCommentInput(false)}>
                  Cancel
                </button>
                <button
                  className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full"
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
            <p key={i} className="border-b pb-2">
              {c}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Class_Notes;