import React, { useEffect, useState } from "react";

interface NotesFile {
  name: string;
  type: string;
  image: string;
}

interface ClassNotesProps {
  assignmentId: number;
  onBack?: () => void;
}

const placeholderImage = "/images/profile.png"; // fallback if an image fails

const normalizePath = (p?: string) => {
  if (!p) return placeholderImage;
  // if JSON has "images/..." or "icons/..." without leading slash, add it
  return p.startsWith("/") ? p : `/${p}`;
};

const Class_Notes: React.FC<ClassNotesProps> = ({ assignmentId, onBack }) => {
  const [data, setData] = useState<any>(null);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  useEffect(() => {
    fetch("/MyClassrooms.json")
      .then((res) => res.json())
      .then((json) => {
        const notes = json.assignments.find((a: any) => a.id === assignmentId);
        setData(notes ?? null);
      })
      .catch(() => setData(null));
  }, [assignmentId]);

  if (!data) return <div className="p-10">Loading...</div>;

  return (
    <div className="w-full flex justify-center bg-[#f5f5f5] py-10">
      {/* Main Container (Figma Width 762px) */}
      <div className="w-[762px] flex flex-col gap-6">
        {/* ---------------- HEADER ---------------- */}
        <div
          className="w-full h-[82px] border border-[#E1E1E1] rounded-lg bg-white p-6 flex items-center gap-4"
          role="region"
          aria-label="project header"
        >
          {/* Circle icon box as per Figma (approx 43 x 44, radius 52) */}
          <div
            className="flex items-center justify-center"
            style={{
              width: 43,
              height: 44,
              borderRadius: 52,
              background: "#FFE89C",
              padding: 10,
              flexShrink: 0,
            }}
          >
            <img
              src={normalizePath("/icons/Icon5.svg")}
              alt="icon"
              style={{ width: 16, height: 14, objectFit: "contain" }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = placeholderImage;
              }}
            />
          </div>

          <div className="flex flex-col">
            <p className="text-[20px] text-black">{data.title}</p>
            <p className="text-[14px] text-gray-500">Ahanaa Das • 2hrs ago</p>
          </div>

          {/* optional back button */}
          {onBack && (
            <div className="ml-auto">
              <button
                onClick={onBack}
                className="text-sm text-[#0A2B5E] border border-transparent hover:underline"
              >
                Back
              </button>
            </div>
          )}
        </div>

        {/* ---------------- NOTES SECTION ---------------- */}
        <div
          className="w-full border border-[#E1E1E1] rounded-lg bg-white p-6 flex flex-col gap-4"
          role="region"
          aria-label="notes section"
        >
          <p className="text-[16px] text-black">Please refer the following notes:</p>

          <div className="flex gap-4 flex-wrap">
            {Array.isArray(data.files) && data.files.length > 0 ? (
              data.files.map((file: NotesFile, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg bg-white"
                  style={{
                    width: 345,
                    height: 82,
                    border: "1px solid #E1E1E1",
                    paddingLeft: 16,
                    paddingRight: 8,
                    flexShrink: 0,
                  }}
                >
                  {/* LEFT TEXT */}
                  <div className="flex flex-col">
                    <p className="text-[16px] text-black">{file.name}</p>
                    <p className="text-[12px] text-gray-500">{file.type}</p>
                  </div>

                  {/* RIGHT IMAGE (Figma 85.66 x 80 approx) */}
                  <img
                    src={normalizePath(file.image)}
                    alt={file.name}
                    className="rounded-lg object-cover"
                    style={{
                      width: 86, // ~85.66
                      height: 80,
                      objectFit: "cover",
                      borderRadius: 6,
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = placeholderImage;
                    }}
                  />
                </div>
              ))
            ) : (
              <div className="text-gray-500">No files available</div>
            )}
          </div>
        </div>

        {/* ---------------- COMMENTS SECTION ---------------- */}
        <div
          className="w-full border border-[#E1E1E1] rounded-lg bg-white p-6 flex flex-col gap-3"
          role="region"
          aria-label="comments section"
        >
          <p className="text-[20px] font-medium">Class Comments</p>

          {!showCommentInput && (
            <button
              onClick={() => setShowCommentInput(true)}
              className="flex items-center gap-2 underline text-[16px]"
            >
              💬 Add comment
            </button>
          )}

          {showCommentInput && (
            <div>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full border border-[#E1E1E1] rounded-lg p-3 text-[14px]"
                placeholder="Write a comment..."
                rows={4}
              />

              <div className="flex justify-end gap-4 mt-3">
                <button
                  onClick={() => setShowCommentInput(false)}
                  className="text-gray-600"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    if (commentText.trim()) {
                      setComments((prev) => [...prev, commentText.trim()]);
                      setCommentText("");
                      setShowCommentInput(false);
                    }
                  }}
                  className="bg-[#0A2B5E] text-white px-6 py-1 rounded-full"
                >
                  Post
                </button>
              </div>
            </div>
          )}

          {comments.length > 0 ? (
            comments.map((c, i) => (
              <p key={i} className="border-b border-[#E1E1E1] pb-2 text-[14px]">
                {c}
              </p>
            ))
          ) : (
            <p className="text-gray-500 text-[14px]">No comments yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Class_Notes;
