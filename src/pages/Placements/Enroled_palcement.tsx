
import image from "../../assets/images/freepik--Document--inject-9.png"

const Enroled_placement = () => {
  return (
    <div className="w-full min-h-screen bg-[#FCFCFC] p-8">

      {/* TOP WHITE CONTAINER */}
<div className="w-full flex justify-center">
  <div
    className="
      w-[1072px]
      h-[511px]
      bg-white
      rounded-lg
      border border-gray-200
      p-6
      opacity-100
      shadow-sm
      flex
      flex-col
      gap-2
    "
  >
    <h1 className="text-2xl font-semibold text-gray-900">
      Placements
    </h1>

    <p className="text-gray-700 max-w-2xl">
      Vel ridiculus porta eget tristique sit donec. Massa duis vestibulum sed tincidunt consectetur vulputate
    </p>

    {/* Illustration */}
    <div className="w-full flex justify-center flex-1 items-center">
      <img
        src={image}
        alt="Resume Illustration"
        className="w-[386.98px] h-[300px] md:w-[500px] object-contain"
      />
    </div>
  </div>
</div>

      {/* BLUE MOCK INTERVIEW SECTION */}
<div className="w-full flex justify-center mt-10">
  <div
    className="
      w-[1072px]
      h-[235px]
      bg-gradient-to-r from-[#0E2A66] to-[#123D85]
      text-white
      rounded-lg
      p-10
      shadow-md
      opacity-100
      flex
      items-center
    "
  >
    <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full">
      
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

        <button className="underline flex items-center gap-2 text-white hover:opacity-80 cursor-pointer transition">
          Schedule Now <span>›</span>
        </button>
      </div>

      {/* RIGHT ILLUSTRATION (future use) */}
    </div>
  </div>
</div>

    </div>
  );
};

export default Enroled_placement;
