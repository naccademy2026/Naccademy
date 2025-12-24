import React, { useEffect, useState } from "react";
import HomeCarouselImg from "../../assets/images/home_corouse_img1.svg.svg";


/* ---------------------------------
   SLIDE 1 — MEAN Stack
---------------------------------- */
const SlideOne: React.FC = () => (
  <div className="flex items-center justify-between gap-10 h-full">
    <img src={HomeCarouselImg} alt="home course" className="w-[196.88px] h-[320.39px] object-cover rounded-lg" />

    <div className="flex-1">
      <h2 className="text-[28px] font-bold mb-3">
        Professional Advanced Development: MEAN Stack
      </h2>

      <p className="text-black mb-5 max-w-[420px]">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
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

      <button className="bg-[#031D4F] text-white px-6 py-2.5 rounded-full">
        Enroll now
      </button>
    </div>

    <div className="flex flex-col gap-4">
      <img src={HomeCarouselImg} alt="home course" className="w-[208px] h-[130px] object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-[261.41px] h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 2 — MEAN Stack
---------------------------------- */
const SlideTwo = () => (
  <div className="flex items-center justify-between gap-10 h-full">
    <img src={HomeCarouselImg} alt="home course" className="w-[196.88px] h-[320.39px] object-cover rounded-lg" />

    <div className="flex-1">
      <h2 className="text-[28px] font-bold mb-3">
        12 Deal Days of December
      </h2>
      <p className="text-gray-600 mb-6 max-w-[420px]">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <button className="bg-[#031D4F] text-white px-6 py-2.5 rounded-full">
        Join Today
      </button>
    </div>

    <div className="flex flex-col gap-4">
      <img src={HomeCarouselImg} alt="home course" className="w-[208px] h-[130px] object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-[261.41px] h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 3 — MEAN Stack
---------------------------------- */

const SlideThree = () => (
  <div className="flex items-center justify-between gap-10 h-full">
    <img src={HomeCarouselImg} alt="home course" className="w-[196.88px] h-[320.39px] object-cover rounded-lg" />

    <div className="flex-1">
      <h2 className="text-[28px] font-bold mb-3">
        Diploma in Software Testing
      </h2>
      <p className="text-gray-600 mb-5 max-w-[420px]">
        Lorem ipsum dolor sit amet consectetur. Facilisi neque senectus
        tincidunt mattis sed aliquet eget pharetra turpis.
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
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

      <button className="bg-[#031D4F] text-white px-6 py-2.5 rounded-full">
        Enroll now
      </button>
    </div>

    <div className="flex flex-col gap-4">
      <img src={HomeCarouselImg} alt="home course" className="w-[208px] h-[130px] object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-[261.41px] h-[130px] object-cover rounded-lg" />
    </div>
  </div>
);

/* ---------------------------------
   SLIDE 4 — MEAN Stack
---------------------------------- */
const SlideFour = () => (
  <div className="flex items-center justify-between gap-10 h-full">
    <img src={HomeCarouselImg} alt="home course" className="w-[196.88px] h-[320.39px] object-cover rounded-lg" />

    <div className="flex-1">
      <h2 className="text-[28px] font-bold mb-3">
        Build Skills. Get Hired.
      </h2>
      <p className="text-gray-600 mb-6 max-w-[420px]">
        Learn from industry experts, work on real projects, and get 100%
        placement assistance through live, hands-on training.
      </p>

      <button className="bg-[#031D4F] text-white px-6 py-2.5 rounded-full">
        Join Today
      </button>
    </div>

    <div className="flex flex-col gap-4">
      <img src={HomeCarouselImg} alt="home course" className="w-[208px] h-[130px] object-cover rounded-lg" />
      <img src={HomeCarouselImg} alt="home course" className="w-[261.41px] h-[130px] object-cover rounded-lg" />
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
    <section
      className="w-full flex justify-center items-center"
      style={{ height: "500px" }}
    >
      <div
        className="relative flex flex-col justify-between bg-white"
        style={{
          width: "1072px",
          height: "408.3867px",
          border: "1px solid #E1E1E1",
          borderRadius: "8px",
          padding: "40px 60px 20px 60px",
        }}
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
