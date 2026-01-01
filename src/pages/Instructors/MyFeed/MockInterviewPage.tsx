import React, { useState } from "react";
import ScheduleInterviewModal from "./ScheduleInterviewModal";

/* =====================
   Reusable Components
===================== */

type CardProps = {
  children: React.ReactNode;
  onClick?: () => void;
  clickable?: boolean;
};

const Card: React.FC<CardProps> = ({
  children,
  onClick,
  clickable = false,
}) => (
  <div
    onClick={onClick}
    className={`bg-white border border-gray-200 rounded-xl ${
      clickable ? "cursor-pointer hover:shadow-sm" : ""
    }`}
  >
    {children}
  </div>
);

type StatCardProps = {
  title: string;
  value: string;
};

const StatCard: React.FC<StatCardProps> = ({ title, value }) => (
  <Card>
    <div className="p-4 text-center">
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
    </div>
  </Card>
);

type TabProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`pb-2 text-sm ${
      active
        ? "border-b-2 border-blue-600 font-semibold text-blue-600"
        : "text-gray-500"
    }`}
  >
    {label}
  </button>
);

/* =====================
   Interview Card
===================== */

type InterviewStatus = "scheduled" | "attended" | "not-attended";

type InterviewCardProps = {
  date: string;
  time: string;
  status?: InterviewStatus;
};

const InterviewCard: React.FC<InterviewCardProps> = ({
  date,
  time,
  status = "scheduled",
}) => (
  <Card clickable>
    <div className="p-4">
      <p className="text-xs text-gray-500 mb-2">Batch Code :</p>

      <div className="flex justify-between items-center">
        {/* LEFT */}
        <div className="flex gap-4">
          <div className="text-sm">
            <p className="font-medium">{date}</p>
            <p className="text-gray-500">{time}</p>
          </div>

          <div className="border-l pl-4">
            <p className="font-medium">Interview with Anil</p>

            <span className="inline-block mt-1 text-xs bg-gray-100 px-2 py-0.5 rounded">
              👤 2
            </span>

            <p className="text-xs text-blue-600 mt-1">
              https://meet.google.com/abc-defg-hij
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Mode : Online
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {status !== "scheduled" && (
            <span
              className={`text-sm font-medium ${
                status === "attended"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {status === "attended"
                ? "Attended"
                : "Not-Attended"}
            </span>
          )}

          <button title="Message">💬</button>
          <button title="More">⋮</button>
        </div>
      </div>
    </div>
  </Card>
);

/* =====================
   Main Page
===================== */

const MockInterviewPage: React.FC = () => {
  const [tab, setTab] = useState<"scheduled" | "completed">("scheduled");
  const [openSchedule, setOpenSchedule] = useState(false);

  return (
    /* 🔴 ONLY CHANGE IS HERE */
    <div
      style={{
        width: "calc(100% - 10cm)", // ⬅️ added
        marginLeft: "1cm",         // ⬅️ added
        marginRight: "10cm",           // ⬅️ added
      }}
      className="p-5 font-sans bg-gray-50"
    >
      {/* Header */}
      <Card clickable>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center font-semibold">
              4
            </div>
            <h2 className="font-semibold">Mock Interview</h2>
          </div>
          <button>▾</button>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 my-5">
        <StatCard title="Total Interviews Scheduled" value="12" />
        <StatCard title="Total Interviews Taken" value="10" />
        <StatCard title="Total Interviews Not Taken" value="02" />
      </div>

      {/* Schedule Header */}
      <Card>
        <div className="flex items-center justify-between p-4">
          <p className="font-medium">Schedule Interview</p>
          <div className="flex items-center gap-4 text-gray-500">
            <span className="text-sm">Current Date</span>

            <button
              title="Add Interview"
              onClick={() => setOpenSchedule(true)}
            >
              ＋
            </button>

            <button title="Sort">⇅</button>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-10 border-b mt-5 mb-4">
        <Tab
          label="Scheduled"
          active={tab === "scheduled"}
          onClick={() => setTab("scheduled")}
        />
        <Tab
          label="Completed"
          active={tab === "completed"}
          onClick={() => setTab("completed")}
        />
      </div>

      {/* Scheduled */}
      {tab === "scheduled" && (
        <div className="space-y-4">
          <InterviewCard date="1 Dec, 2025" time="11 AM" />
          <InterviewCard date="5 Dec, 2025" time="2 PM" />
        </div>
      )}

      {/* Completed */}
      {tab === "completed" && (
        <div className="space-y-4">
          <InterviewCard
            date="1 Dec, 2025"
            time="10 AM"
            status="attended"
          />
          <InterviewCard
            date="5 Dec, 2025"
            time="2 PM"
            status="not-attended"
          />
        </div>
      )}

      {/* Class Comments */}
      <Card>
        <div className="p-4 mt-6">
          <p className="font-medium mb-2">Class Comments</p>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" />
            Add comment
          </label>
        </div>
      </Card>

      {/* Modal */}
      {openSchedule && (
        <ScheduleInterviewModal
          onClose={() => setOpenSchedule(false)}
        />
      )}
    </div>
  );
};

export default MockInterviewPage;
