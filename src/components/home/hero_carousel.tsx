import { useEffect, useState } from "react";
import HomeCarouselImg from "../../assets/images/home_corouse_img1.svg.svg";
import HomeCarouselImg3 from "../../assets/images/home_corouse_img3.svg.svg";
import HomeCarouselImg2 from "../../assets/images/home_corouse_img2.svg.svg";


// Placeholder image component
// const PlaceholderImg = ({ className, alt }: { className?: string; alt?: string }) => (
//   <div className={`${className} bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-gray-400 text-xs`}>
//     {alt}
//   </div>
// );

/* ---------------------------------
   SLIDE 1 – MEAN Stack
---------------------------------- */
const SlideOne = () => (
  <div className="relative w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[29px]">
    {/* Left Image */}
    <img
      src={HomeCarouselImg}
      style={{
        width: "196.87625122070312px",
        height: "320.38671875px",
        transform: "rotate(0deg)",
        opacity: 1,
        borderRadius: "8px",
      }}
      className="flex-shrink-0 object-cover rounded-lg"
    />

    {/* Center Content */}
    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">
        Professional Advanced Development: MEAN Stack
      </h2>

      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-3 lg:mb-3">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      {/* Feature grid */}
      <div className="grid grid-cols-2 gap-3 mb-3 md:mb-4 justify-center md:justify-start">
        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[177px] h-[41px] justify-start">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <rect x="2" y="7" width="20" height="12" rx="2" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M8 7V5a4 4 0 0 1 8 0v2" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm text-gray-700">Industry-Aligned</span>
        </div>

        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[147px] h-[41px] justify-start">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M4 12h4l2 6 6-12" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm text-gray-700">Hands On</span>
        </div>

        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[172px] h-[41px] justify-start">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="12" cy="12" r="4" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M12 2v4" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 18v4" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-sm text-gray-700">Career Ready</span>
        </div>

        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[147px] h-[41px] justify-start">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M21 15v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 10l5-3 5 3" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm text-gray-700">Live Projects</span>
        </div>
      </div>

      <div className="flex justify-center md:justify-start">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition"
          style={{
            width: "208px",
            height: "40px",
            gap: "40px",
            padding: "12px",
            borderRadius: "500px",
            opacity: 1,
          }}
        >
          Enroll now
        </button>
      </div>
    </div>

    {/* Right Images - Desktop Only */}
    <div className="hidden lg:flex flex-col gap-[29px] justify-center items-end flex-shrink-0 w-[261.40625px] h-full overflow-hidden">
      <img
        src={HomeCarouselImg3}
        alt="Course 1"
        style={{
          width: "208px",
          height: "130px",
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
        }}
        className="object-cover rounded-lg"
      />
      <img
        src={HomeCarouselImg2}
        alt="Course 2"
        style={{
          width: "261.40625px",
          height: "130px",
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
          marginRight: "54px"
        }}
        className="object-cover rounded-lg"
      />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 2 – 12 Deal Days
---------------------------------- */
const SlideTwo = () => (
  <div className="relative w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[29px]">
    <img
      src="/images/super_sale.svg"
      alt="Super Sale"
      className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.87625122070312px] lg:h-[320.38671875px] object-cover rounded-lg"
      style={{
        transform: "rotate(0deg)",
        opacity: 1,
        borderRadius: "8px",
      }}
    />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">
        12 Deal Days of December
      </h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <button className="inline-flex items-center justify-center px-4 py-2 lg:p-[12px] rounded-full lg:rounded-[500px] font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto lg:w-[208px] lg:h-[40px] lg:gap-[40px] lg:opacity-100 lg:rotate-0">
        Join Today
      </button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img
        src="/images/corousel_writing.svg"
        alt="Team 1"
        className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
        }}
      />
      <img
        src="/images/corousel_crew.svg"
        alt="Team 2"
        className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
          marginRight: "53.41px"
        }}
      />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 3 – Software Testing
---------------------------------- */
const SlideThree = () => (
  <div className="relative w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[29px]">
    <img
      src="/images/cs3_manwriting.svg"
      alt="Super Sale"
      className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.87625122070312px] lg:h-[320.38671875px] object-cover rounded-lg"
      style={{
        transform: "rotate(0deg)",
        opacity: 1,
        borderRadius: "8px",
      }}
    />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">
        Diploma in Software Testing
      </h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="flex flex-wrap gap-2 mb-2 lg:mb-2.5 justify-center md:justify-start">
        {["Industry-Aligned", "Hands On", "Career Ready", "Live Projects"].map(
          (t) => (
            <span
              key={t}
              className="px-2.5 py-1 border border-gray-200 rounded-full text-[0.7rem] sm:text-xs"
            >
              {t}
            </span>
          )
        )}
      </div>

      <button
          type="button"
          className="inline-flex items-center justify-center rounded-full font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition"
          style={{
            width: "208px",
            height: "40px",
            gap: "40px",
            padding: "12px",
            borderRadius: "500px",
            opacity: 1,
          }}
        >
          Enroll now
        </button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img
        src="/images/cs3_crew2.svg"
        alt="Team 1"
        className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
        }}
      />
      <img
        src="/images/cs3_qualitycontrol.svg"
        alt="Team 2"
        className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
          marginRight: "53.41px"
        }}
      />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 4 – Build Skills
---------------------------------- */
const SlideFour = () => (
  <div className="relative w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[29px]">
    <img
      src="/images/cs4_Target.svg"
      alt="Super Sale"
      className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.87625122070312px] lg:h-[320.38671875px] object-cover rounded-lg"
      style={{
        transform: "rotate(0deg)",
        opacity: 1,
        borderRadius: "8px",
      }}
    />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">
        Build Skills. Get Hired.
      </h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">
        Learn from industry experts, work on real projects, and get 100%
        placement assistance through live, hands-on training.
      </p>

      <button className="inline-flex items-center justify-center px-4 py-2 lg:p-[12px] rounded-full lg:rounded-[500px] font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto lg:w-[208px] lg:h-[40px] lg:gap-[40px] lg:opacity-100 lg:rotate-0">
        Join Today
      </button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img
        src="/images/cs4_shakehands.svg"
        alt="Team 1"
        className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
        }}
      />
      <img
        src="/images/cs4_classbeingtaken.svg"
        alt="Team 2"
        className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg"
        style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "8px",
          marginRight: "53.41px"
        }}
      />
    </div>
  </div>
);

const TOTAL_SLIDES = 4;

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((p) => (p - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);

  const next = () =>
    setCurrent((p) => (p + 1) % TOTAL_SLIDES);

return (
  <section className="w-full flex justify-center items-center p-4">
    <div className="relative bg-white w-full max-w-[1072px] border border-[#E1E1E1] rounded-lg overflow-hidden">

      {/* Carousel Navigation – Vertically Centered */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="
          absolute left-[8px] md:left-[16px] lg:left-[24px]
          top-1/2 -translate-y-1/2
          w-[20px] h-[45px]
          bg-[#F8F8F8]
          border border-[#E1E1E1]
          rounded-lg
          shadow-sm
          flex items-center justify-center
          hover:bg-gray-100
          transition
          z-30
          
        " 
      >
        <img
          src="/icons/corousel_navigateback.svg"
          alt="Previous"
          className="w-4 h-4"
        />
        
      </button>

      <button
        onClick={next}
        aria-label="Next slide"
        className="
          absolute right-[8px] md:right-[16px] lg:right-[24px]
          top-1/2 -translate-y-1/2
          w-[20px] h-[45px]
          bg-[#F8F8F8]
          border border-[#E1E1E1]
          rounded-lg
          shadow-sm
          flex items-center justify-center
          hover:bg-gray-100
          transition
          z-30
        "
      >
        <img
          src="/icons/corousel_navigatenext.svg"
          alt="Next"
          className="w-4 h-4"
        />
      </button>

      {/* Slide Container */}
      <div className="px-5 py-6 md:px-8 md:py-8 lg:px-[60px] lg:py-[40px]">
        <div className="w-full h-[380px] sm:h-[420px] md:h-[280px] lg:h-[320px]">
          {current === 0 && <SlideOne />}
          {current === 1 && <SlideTwo />}
          {current === 2 && <SlideThree />}
          {current === 3 && <SlideFour />}
        </div>
      </div>

      {/* Controls (pagination ONLY — untouched position) */}
      <div className="relative flex items-center justify-center pb-5 lg:pb-[20px]">
        <div className="flex gap-2">
          {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`cursor-pointer transition-all rounded-full ${
                current === i
                  ? "w-6 h-2 bg-[#031D4F]"
                  : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

    </div>
  </section>
);

};

export default HeroCarousel;