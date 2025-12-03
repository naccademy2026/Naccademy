import React from "react";
import image from "../../assets/images/freepik--Document--inject-9.png"

const Enroled_placement = () => {
  return (
    <div className="w-full min-h-screen bg-[#F8F8F8]">

      {/* TOP WHITE CONTAINER */}
      <div className="w-full bg-white rounded-b-xl shadow-sm p-10">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Placements
        </h1>

        <p className="text-gray-700 max-w-2xl mb-10">
          Vel ridiculus porta eget tristique sit donec. Massa duis vestibulum sed tincidunt consectetur vulputate
        </p>

        {/* Illustration */}
        <div className="w-full flex justify-center">
          <img
             src={image}
            alt="Resume Illustration"
            className="w-[386.98px] h-[339.48px] md:w-[500px] object-contain"
          />
        </div>
      </div>

      {/* BLUE MOCK INTERVIEW SECTION */}
      <div className="w-full bg-gradient-to-r from-[#0E2A66] to-[#123D85] text-white rounded-lg mt-10 p-10 shadow-md">
        <div className="flex flex-col md:flex-row justify-between items-center">

          {/* LEFT TEXT */}
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Schedule Your Online Mock Interview
            </h2>

            <p className="text-blue-100 mb-6 leading-relaxed">
              Take your interview preparation to the next level! Schedule an online mock interview
              through BoWizzy and receive real-time feedback from experienced mentors to refine
              your performance and build confidence.
            </p>

            <button className="underline flex items-center gap-2 text-white hover:opacity-80">
              Schedule Now <span>›</span>
            </button>
          </div>

          {/* RIGHT ILLUSTRATION */}
          <img
            src="/chat_mock.png"  // <-- replace with your illustration
            alt="Chat Illustration"
            className="w-40 md:w-48 mt-6 md:mt-0 object-contain"
          />
        </div>
      </div>

    </div>
  );
};

export default Enroled_placement;
