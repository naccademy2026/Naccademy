import React, { useEffect, useState } from "react";
import HomeCarouselImg from "../../assets/images/home_corouse_img1.svg.svg";


/* ---------------------------------
   SLIDE 1 — MEAN Stack
---------------------------------- */
const SlideOne: React.FC = () => (
  <div
    className="
      relative w-full flex flex-col md:flex-row items-center
      gap-6 md:gap-10

      /* Mobile untouched */
      min-h-[420px] sm:min-h-[460px]

      /* Desktop: fit container */
      lg:h-[320px] lg:items-center
    "
  >

    <img src={HomeCarouselImg} alt="home course" className="
  flex-shrink-0
  w-36 sm:w-48 md:w-[180px] lg:w-[160px]
  object-cover rounded-lg
" />

    <div className="flex-1 max-w-[520px] text-center md:text-left">      <h2 className="font-bold text-gray-900 text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight mb-2">
        Professional Advanced Development: MEAN Stack
      </h2>

      <p className="text-gray-700 text-[clamp(0.9rem,1.4vw,1rem)] leading-relaxed mb-3 break-words">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="flex flex-wrap gap-3 mb-3 justify-center md:justify-start">
        {["Industry-Aligned", "Hands On", "Career Ready", "Live Projects"].map(
          (t) => (
            <span
              key={t}
              className="px-4 py-1.5 border border-gray-200 rounded-full text-sm"
            >
              {t}
            </span>
          )
        )}
      </div>

      <button className="inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold text-sm sm:text-base bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto">
        Enroll now
      </button>
    </div>

    <div className="hidden md:flex flex-col gap-4 justify-center h-full">
      <img src={HomeCarouselImg} alt="home course" className="w-36 sm:w-44 md:w-[208px] h-auto object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-44 sm:w-56 md:w-[261px] h-auto object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 2 — MEAN Stack
---------------------------------- */
const SlideTwo = () => (
  <div
    className="
      relative w-full flex flex-col md:flex-row items-center
      gap-6 md:gap-10

      /* Mobile untouched */
      min-h-[420px] sm:min-h-[460px]

      /* Desktop: fit container */
      lg:h-[320px] lg:items-center
    "
  >

    <img src={HomeCarouselImg} alt="home course" className="
  flex-shrink-0
  w-36 sm:w-48 md:w-[180px] lg:w-[160px]
  object-cover rounded-lg
" />

    <div className="flex-1 max-w-[520px] text-center md:text-left">      <h2 className="font-bold text-gray-900 text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight mb-2">
        12 Deal Days of December
      </h2>
      <p className="text-gray-700 text-[clamp(0.9rem,1.4vw,1rem)] leading-relaxed mb-3 break-words">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <button className="inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold text-sm sm:text-base bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto">
        Join Today
      </button>
    </div>

    <div className="hidden md:flex flex-col gap-4 justify-center h-full">
      <img src={HomeCarouselImg} alt="home course" className="w-36 sm:w-44 md:w-[208px] h-auto object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-44 sm:w-56 md:w-[261px] h-auto object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 3 — MEAN Stack
---------------------------------- */

const SlideThree = () => (
  <div
    className="
      relative w-full flex flex-col md:flex-row items-center
      gap-6 md:gap-10

      /* Mobile untouched */
      min-h-[420px] sm:min-h-[460px]

      /* Desktop: fit container */
      lg:h-[320px] lg:items-center
    "
  >

    <img src={HomeCarouselImg} alt="home course" className="
  flex-shrink-0
  w-36 sm:w-48 md:w-[180px] lg:w-[160px]
  object-cover rounded-lg
" />

    <div className="flex-1 max-w-[520px] text-center md:text-left">      <h2 className="font-bold text-gray-900 text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight mb-2">
        Diploma in Software Testing
      </h2>
      <p className="text-gray-700 text-[clamp(0.9rem,1.4vw,1rem)] leading-relaxed mb-3 break-words">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="flex flex-wrap gap-3 mb-3 justify-center md:justify-start">
        {["Industry-Aligned", "Hands On", "Career Ready", "Live Projects"].map(
          (t) => (
            <span
              key={t}
              className="px-4 py-1.5 border border-gray-200 rounded-full text-sm"
            >
              {t}
            </span>
          )
        )}
      </div>

      <button className="inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold text-sm sm:text-base bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto">
        Enroll now
      </button>
    </div>


    <div className="hidden md:flex flex-col gap-4 justify-center h-full">

      <img src={HomeCarouselImg} alt="home course" className="w-36 sm:w-44 md:w-[208px] h-auto object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-44 sm:w-56 md:w-[261px] h-auto object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 4 — MEAN Stack
---------------------------------- */
const SlideFour = () => (
  <div
    className="
      relative w-full flex flex-col md:flex-row items-center
      gap-6 md:gap-10

      /* Mobile untouched */
      min-h-[420px] sm:min-h-[460px]

      /* Desktop: fit container */
      lg:h-[320px] lg:items-center
    "
  >

    <img src={HomeCarouselImg} alt="home course" className="
  flex-shrink-0
  w-36 sm:w-48 md:w-[180px] lg:w-[160px]
  object-cover rounded-lg
" />

    <div className="flex-1 max-w-[520px] text-center md:text-left">      <h2 className="font-bold text-gray-900 text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight mb-2">
        Build Skills. Get Hired.
      </h2>
      <p className="text-gray-700 text-[clamp(0.9rem,1.4vw,1rem)] leading-relaxed mb-3 break-words">
        Learn from industry experts, work on real projects, and get 100%
        placement assistance through live, hands-on training.
      </p>

      <button className="inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold text-sm sm:text-base bg-[#031D4F] text-white hover:bg-[#042a6b] transition w-full sm:w-auto">
        Join Today
      </button>
    </div>

    <div className="hidden md:flex flex-col gap-4 justify-center h-full">
      <img src={HomeCarouselImg} alt="home course" className="w-36 sm:w-44 md:w-[208px] h-auto object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-44 sm:w-56 md:w-[261px] h-auto object-cover rounded-lg" />
    </div>
  </div>
);


const TOTAL_SLIDES = 4;

const HeroCarousel: React.FC = () => {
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
    <section className="w-full flex justify-center items-center">
      <div
        className="
          relative bg-white w-full max-w-[1072px]
          border border-[#E1E1E1] rounded-lg
          overflow-hidden

          /* Mobile (unchanged) */
          px-5 py-6

          /* Tablet */
          md:px-8 md:py-8

          /* Desktop – EXACT FIGMA */
          lg:px-[60px] lg:pt-[40px] lg:pb-[20px]
          lg:h-[408px]
        "
      >


        {current === 0 && <SlideOne />}
        {current === 1 && <SlideTwo />}
        {current === 2 && <SlideThree />}
        {current === 3 && <SlideFour />}

        {/* Controls */}
        <div className="relative flex items-center justify-center mt-4">
          <button
            onClick={prev}
            className="absolute left-0 w-8 h-8 border border-gray-200 rounded-full"
          >
            ‹
          </button>

          <div className="flex gap-2">
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <span
                key={i}
                onClick={() => setCurrent(i)}
                className={`cursor-pointer transition-all rounded-full ${
                  current === i
                    ? "w-6 h-2 bg-[#031D4F]"
                    : "w-2 h-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="absolute right-0 w-8 h-8 border border-gray-200 rounded-full"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
