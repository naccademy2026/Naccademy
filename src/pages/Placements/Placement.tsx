import React from "react";
import { useNavigate } from "react-router-dom";
import personal_details from "./Personal_Details";

export default function Placement() {
  const navigate = useNavigate();

  const handleCompleteProfile = () => {
    navigate("/placements/personal_details"); // UPDATED AS REQUESTED
  };

  const handleAddLink = () => {
    // Add your link logic here
  };

  const handleScheduleNow = () => {
    // Add scheduling functionality
  };

  return (
    <div className="w-full min-h-screen bg-[#FCFCFC] p-8">
      <div className="max-w-5xl mx-auto">

        {/* Heading Box */}
        <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 mb-8 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-800 ">Placements</h1>
        </div>

        {/* 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          {/* Placement Details */}
          <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm">
            <h2 className="text-base font-semibold text-gray-900 mb-1">
              Placement Details
            </h2>

            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
              Please provide placement details to apply for companies.
            </p>

            <button
              onClick={handleCompleteProfile}
              className="bg-[#031D4F] hover:bg-[#0C327E] text-white font-medium py-2 rounded-full w-fit px-6 transition mt-4"
            >
              Complete Profile
            </button>
          </div>

          {/* BoWizzy Link */}
          <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm">
            <h2 className="text-base font-semibold text-gray-900 mb-1">
              Bowizzy Link
            </h2>

            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
              Please provide BoWizzy resume link and complete the application process.
            </p>

            <button
              onClick={handleAddLink}
              className="border border-[#1A1A1A] text-[#1A1A1A] hover:bg-gray-50 font-medium py-2 rounded-full w-fit px-6 transition"
            >
              Add Link
            </button>
          </div>
        </div>

        {/* Mock Interview Section */}
        <div className="bg-gradient-to-r from-[#0F2C68] to-[#134083] text-white rounded-xl p-8 shadow-md">
          <div className="flex justify-between items-center">

            {/* Left Text */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold mb-2">
                Schedule Your Online Mock Interview
              </h2>

              <p className="text-blue-100 text-sm mb-6 leading-relaxed max-w-md">
                Take your interview preparation to the next level! Schedule an
                online mock interview through BoWizzy and receive real-time
                feedback from experienced mentors to refine your performance and
                build confidence.
              </p>

              <button
                onClick={handleScheduleNow}
                className="text-white font-medium underline flex items-center gap-1 hover:opacity-90"
              >
                Schedule Now <span>›</span>
              </button>
            </div>

            {/* Right Illustration */}
            <img
              src="/mock_interview_graphic.png" // ADD YOUR FIGMA IMAGE HERE
              alt="Chat Illustration"
              className="hidden md:block w-40 h-40 object-contain"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
