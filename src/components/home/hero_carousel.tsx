import { useState } from "react";
import HomeCarouselImg from "../../assets/images/home_corouse_img1.svg.svg";
import HomeCarouselImg3 from "../../assets/images/home_corouse_img3.svg.svg";
import HomeCarouselImg2 from "../../assets/images/home_corouse_img2.svg.svg";

const SlideOne = () => (
  <div className="w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[20px] hero-slide">
    <img
      src={HomeCarouselImg}
      alt="MEAN Stack"
      style={{
        width: "196.876px",
        height: "320.3867px",
        borderRadius: "8px",
      }}
      className="flex-shrink-0 object-cover rounded-lg"
    />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">
        Professional Advanced Development: MEAN Stack
      </h2>

      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-3 lg:mb-3">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-3 md:mb-4 justify-center md:justify-start">
        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[177px] h-[41px] justify-start">
          <span className="text-sm text-gray-700">Industry-Aligned</span>
        </div>
        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[147px] h-[41px] justify-start">
          <span className="text-sm text-gray-700">Hands On</span>
        </div>
        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[172px] h-[41px] justify-start">
          <span className="text-sm text-gray-700">Career Ready</span>
        </div>
        <div className="flex items-center gap-[4px] px-[16px] py-[6px] bg-white border border-gray-200 rounded-[24px] w-[147px] h-[41px] justify-start">
          <span className="text-sm text-gray-700">Live Projects</span>
        </div>
      </div>

      <div className="flex justify-center md:justify-start">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition"
          style={{ width: "208px", height: "40px", padding: "12px", borderRadius: "500px" }}
        >
          Enroll now
        </button>
      </div>
    </div>

    <div className="hidden lg:flex flex-col gap-[29px] justify-center items-end flex-shrink-0 w-[261.40625px] h-full overflow-hidden">
      <img src={HomeCarouselImg3} alt="Course 1" style={{ width: "208px", height: "130px", borderRadius: "8px" }} className="object-cover rounded-lg" />
      <img src={HomeCarouselImg2} alt="Course 2" style={{ width: "261.40625px", height: "130px", borderRadius: "8px", marginRight: "54px" }} className="object-cover rounded-lg" />
    </div>
  </div>
);

const SlideTwo = () => (
  <div className="w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[20px] hero-slide">
    <img src="/images/super_sale.svg" alt="Super Sale" className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.876px] lg:h-[320.3867px] object-cover rounded-lg" />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">12 Deal Days of December</h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus tincidunt mattis sed aliquet eget pharetra turpis.</p>
      <button className="inline-flex items-center justify-center px-4 py-2 lg:p-[12px] rounded-full lg:rounded-[500px] font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto lg:w-[208px] lg:h-[40px]">Join Today</button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img src="/images/corousel_writing.svg" alt="Team 1" className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg" />
      <img src="/images/corousel_crew.svg" alt="Team 2" className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

const SlideThree = () => (
  <div className="w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[20px] hero-slide">
    <img src="/images/cs3_manwriting.svg" alt="Testing" className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.876px] lg:h-[320.3867px] object-cover rounded-lg" />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">Diploma in Software Testing</h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus tincidunt mattis sed aliquet eget pharetra turpis.</p>

      <div className="flex flex-wrap gap-2 mb-2 lg:mb-2.5 justify-center md:justify-start">
        {["Industry-Aligned", "Hands On", "Career Ready", "Live Projects"].map((t) => (
          <span key={t} className="px-2.5 py-1 border border-gray-200 rounded-full text-[0.7rem] sm:text-xs">{t}</span>
        ))}
      </div>

      <button type="button" className="inline-flex items-center justify-center rounded-full font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition" style={{ width: "208px", height: "40px", padding: "12px", borderRadius: "500px" }}>Enroll now</button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img src="/images/cs3_crew2.svg" alt="Team 1" className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg" />
      <img src="/images/cs3_qualitycontrol.svg" alt="Team 2" className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

const SlideFour = () => (
  <div className="w-full h-full flex flex-col md:flex-row items-center gap-4 md:gap-6 lg:gap-[20px] hero-slide">
    <img src="/images/cs4_Target.svg" alt="Build Skills" className="flex-shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-[140px] md:h-[180px] lg:w-[196.876px] lg:h-[320.3867px] object-cover rounded-lg" />

    <div className="flex-1 max-w-[420px] lg:max-w-[440px] text-center md:text-left">
      <h2 className="font-bold text-gray-900 text-lg sm:text-xl lg:text-[1.5rem] leading-tight mb-1.5 lg:mb-2">Build Skills. Get Hired.</h2>
      <p className="text-gray-700 text-xs sm:text-sm lg:text-[0.875rem] leading-relaxed mb-2 lg:mb-2.5">Learn from industry experts, work on real projects, and get 100% placement assistance through live, hands-on training.</p>
      <button className="inline-flex items-center justify-center px-4 py-2 lg:p-[12px] rounded-full lg:rounded-[500px] font-semibold text-xs sm:text-sm bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto lg:w-[208px] lg:h-[40px]">Join Today</button>
    </div>

    <div className="hidden lg:flex flex-col gap-3 justify-center items-end flex-shrink-0">
      <img src="/images/cs4_shakehands.svg" alt="Team 1" className="w-[208px] h-[100px] lg:h-[130px] object-cover rounded-lg" />
      <img src="/images/cs4_classbeingtaken.svg" alt="Team 2" className="w-[261px] h-[108px] lg:w-[261.40625px] lg:h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

const TOTAL_SLIDES = 4;

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((p) => (p - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  const next = () => setCurrent((p) => (p + 1) % TOTAL_SLIDES);

  return (
    <>
      <style>{`
        /* Preserve desktop height but ensure mobile slides are at least desktop height, center content and avoid overlap */
        .hero-carousel {
          min-height: 408.38671875px;
        }

        @media (max-width: 1279px) {
          /* Force slides to have at least desktop height and layout vertically centered */
          .hero-slide {
            min-height: 408.38671875px; /* desktop carousel height */
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            padding-top: 12px;
            padding-bottom: 12px;
            box-sizing: border-box;
            width: 100%;
          }

          /* Ensure inner slide area matches desktop inner height and centers content */
          .hero-carousel .slide-area {
            min-height: 348.38671875px; /* desktop inner slide content height */
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Make images responsive on small screens and center them */
          .hero-slide img {
            width: auto !important;
            height: auto !important;
            max-width: 240px;
            max-height: 360px;
            display: block;
            margin: 0 auto !important;
          }

          /* Ensure the text column spans full width and is centered */
          .hero-slide .flex-1 {
            max-width: 100% !important;
            text-align: center !important;
          }

          /* Keep large-only decorative images hidden on small screens */
          .hero-slide .hidden.lg\:flex {
            display: none !important;
          }

          /* Slightly nudge nav buttons inward on smaller screens to avoid overlap */
          .hero-carousel .left-nav { left: 8px !important; }
          .hero-carousel .right-nav { right: 8px !important; }
        }
      `}</style>

      <section className="w-full flex justify-center items-center p-4">
<div className="relative w-full max-w-[1072px] bg-white border border-[#E1E1E1] rounded-[8px] overflow-hidden lg:h-[408.38671875px] group hero-carousel">

        {/* Navigation buttons (translucent, visible on hover) */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-[16px] top-1/2 -translate-y-1/2 z-30 w-[40px] h-[40px] rounded-lg flex items-center justify-center bg-white/60 backdrop-blur-sm border border-[#E1E1E1] opacity-0 group-hover:opacity-100 transition left-nav"
        >
          <img src="/icons/corousel_navigateback.svg" alt="Prev" className="w-4 h-4" />
        </button>

        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-[16px] top-1/2 -translate-y-1/2 z-30 w-[40px] h-[40px] rounded-lg flex items-center justify-center bg-white/60 backdrop-blur-sm border border-[#E1E1E1] opacity-0 group-hover:opacity-100 transition right-nav"
        >
          <img src="/icons/corousel_navigatenext.svg" alt="Next" className="w-4 h-4" />
        </button>

        {/* Slide area */}
        <div className="px-5 py-6 md:px-8 md:py-8 lg:px-[60px] lg:pt-[40px] lg:pb-[20px] slide-area">
          <div className="w-full h-auto lg:h-[348.38671875px] flex items-center">
            {current === 0 && <SlideOne />}
            {current === 1 && <SlideTwo />}
            {current === 2 && <SlideThree />}
            {current === 3 && <SlideFour />}
          </div>
        </div>

        {/* Pagination */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center">
          <div className="flex gap-2">
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`rounded-full transition-all ${current === i ? "w-6 h-2 bg-[#031D4F]" : "w-2 h-2 bg-gray-300 hover:bg-gray-400"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
      </>
  );
};

export default HeroCarousel;