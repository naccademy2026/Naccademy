import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCoursesViewAll from "./profile_CoursesViewAll";
import InterestsDialogue from "../../components/common/home_InterstsDialogue";

interface StatCardProps {
  icon: string;
  iconAlt: string;
  count: number | string;
  label: string;
  bgColor: "blue" | "purple" | "green";
}

const StatCard: React.FC<StatCardProps> = ({ icon, iconAlt, count, label, bgColor }) => {
  const bgColorClasses = {
    blue: "bg-[#141A78]",
    purple: "bg-[#490048]",
    green: "bg-[#004519]",
  };

  return (
    <div
      className={`${bgColorClasses[bgColor]} rounded-lg p-6 flex flex-col items-center justify-center min-h-[162px] relative overflow-hidden`}
    >
      <div className="absolute inset-0 opacity-20">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M0,100 Q50,80 100,100 T200,100 L200,200 L0,200 Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="absolute top-4 right-4 bg-white rounded-full p-2 z-10">
        <img src={icon} alt={iconAlt} className="w-5 h-5" />
      </div>

      <div className="relative z-10 text-center">
        <div className="text-white text-5xl font-bold mb-2">{count}</div>
        <div className="text-white text-sm font-medium">{label}</div>
      </div>
    </div>
  );
};

const ProfileLanding: React.FC = () => {
  const navigate = useNavigate();
  const [isInterestsOpen, setIsInterestsOpen] = useState(false);

  return (
    <div className="bg-[#F7F7F7] w-full min-h-screen flex flex-col items-start py-6 pl-[5px]">
      {/* Header */}
      <div className="w-[762px] h-[79px] bg-white px-6 py-4 border border-[#E1E1E1] rounded-lg mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Nacademy Profile</h1>
        <button
          className="text-blue-600 underline text-sm"
          onClick={() => setIsInterestsOpen(true)}
        >
          Edit Interests
        </button>
      </div>

      {/* Courses Section */}
      <div className="w-[762px] bg-white p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-6 mb-6">
        <h2 className="text-black text-xl font-bold">Courses</h2>

        {/* Courses Summary */}
        <div className="w-full p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-6 bg-white mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-black text-xl font-bold">Courses Summary</h3>
            <button className="text-black text-base border-b border-black">View Analytics</button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/55f0b428-e8aa-4cac-8177-9a88694253af"
              iconAlt="Assignments"
              count={40}
              label="Total Assignments"
              bgColor="blue"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/00cbae84-57cb-4d62-84f6-fa9b04ca40a4"
              iconAlt="Pending"
              count={3}
              label="Pending Assignments"
              bgColor="purple"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/06892a3f-1555-4f6d-8f5f-7ddf1a7d0db8"
              iconAlt="Interviews"
              count={42}
              label="Total Mock Interview"
              bgColor="green"
            />
          </div>
        </div>

        {/* Course Information */}
        <div className="w-full p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-4 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-black text-xl font-bold">Course Information</h3>
            <button
              className="text-black text-base border-b border-black"
              onClick={() => navigate("/profile/courses")}
            >
              View all
            </button>
          </div>

          <div className="space-y-4">
            {/* Course 1 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Java Full Stack
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#FAFFD9] py-1 px-3 rounded-lg">
                  <span className="text-[#787E04] text-sm">Ongoing</span>
                </div>
              </div>
              <button className="text-black text-base border-b border-black whitespace-nowrap">
                View receipt
              </button>
            </div>

            {/* Course 2 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Playwright
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#FAFFD9] py-1 px-3 rounded-lg">
                  <span className="text-[#787E04] text-sm">Ongoing</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-[#031D4F] text-white text-sm py-1 px-3 rounded-lg whitespace-nowrap">
                  Pay fees
                </button>
                <button className="text-black text-base border-b border-black whitespace-nowrap">
                  View receipt
                </button>
              </div>
            </div>

            {/* Course 3 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Mern Stack
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#D5FFE3] py-1 px-3 rounded-lg">
                  <span className="text-[#007B29] text-sm">Completed</span>
                </div>
              </div>
              <button className="text-black text-base border-b border-black whitespace-nowrap">
                View receipt
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Placements Section */}
      <div className="bg-white p-6 rounded-lg border border-[#E1E1E1] w-[762px] flex flex-col gap-6 mb-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-black text-xl font-bold">Placements</h2>
          <button className="text-black text-base border-b border-black">View Analytics</button>
        </div>

        {/* Jobs Section */}
        <div className="w-full p-6 flex flex-col gap-6 bg-white rounded-lg border border-[#E1E1E1]">
          <h3 className="text-black text-xl font-bold">Jobs</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/88f66bc6-835c-4180-be03-cdf4c2ad8122"
              iconAlt="Applied"
              count={12}
              label="Applied"
              bgColor="blue"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fb2fab94-1551-4a8c-9bbc-8f2b128bd5fd"
              iconAlt="Rejected"
              count={6}
              label="Rejected"
              bgColor="purple"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8f57f7b1-8211-4625-8bce-d7816c6be04a"
              iconAlt="Offered"
              count={1}
              label="Offered"
              bgColor="green"
            />
          </div>
        </div>

        {/* Interviews Section */}
        <div className="w-full p-6 flex flex-col gap-4 bg-white rounded-lg border border-[#E1E1E1]">
          <h3 className="text-black text-xl font-bold">Interviews</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/88f66bc6-835c-4180-be03-cdf4c2ad8122"
              iconAlt="Scheduled"
              count={12}
              label="Scheduled"
              bgColor="blue"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fb2fab94-1551-4a8c-9bbc-8f2b128bd5fd"
              iconAlt="Attended"
              count={6}
              label="Attended"
              bgColor="purple"
            />
            <StatCard
              icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8f57f7b1-8211-4625-8bce-d7816c6be04a"
              iconAlt="Missed"
              count={1}
              label="Missed"
              bgColor="green"
            />
          </div>
        </div>

        {/* Placement Details & Bowizzy Link */}
        <div className="w-full flex justify-between gap-[10px] mt-4">
          {/* Placement Details */}
          <div className="w-[324.5px] h-[101px] p-5 flex flex-col justify-between rounded-lg border border-[#E1E1E1]">
            <h4 className="text-black text-base font-semibold">Placement Details</h4>
            <button className="text-black text-base flex items-center gap-2 border-b border-black">
              Edit placement details
              <span>→</span>
            </button>
          </div>

          {/* Bowizzy Link */}
          <div className="w-[324.5px] h-[93px] p-5 flex flex-col justify-between rounded-lg border border-[#E1E1E1]">
            <h4 className="text-black text-base font-semibold">Bowizzy Link</h4>
            <div className="flex items-center justify-between">
              <span className="text-black text-base">Aleena_resume.com</span>
              <button className="bg-[#031D4F] text-white p-2 rounded-lg">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M11 2H14V5M14 2L8 8M6 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <InterestsDialogue
        isOpen={isInterestsOpen}
        onClose={() => setIsInterestsOpen(false)}
      />
    </div>
  );
};

export default ProfileLanding;