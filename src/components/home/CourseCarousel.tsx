import React, { useEffect, useRef, useState } from "react";
import CourseCard from "../common/CourseCard";

interface Course {
  id: string;
  title: string;
  subtitle?: string;
  time?: string;
  badge?: string;
  imgSrc?: string;
  rating?: string | number;
}

const defaultCourses: Course[] = [
  { id: "1", title: "Professional Starter: Software Testing (Java)", badge: "OFFLINE", imgSrc: "/images/course_testing.jpg", rating: "4.0" },
  { id: "2", title: "Professional Starter: Software Testing (Python)", badge: "OFFLINE", imgSrc: "/images/course_testing2.jpg", rating: "4.0" },
  { id: "3", title: "Professional Advanced: Automation with Java", badge: "ONLINE", imgSrc: "/images/course_automation.jpg", rating: "4.0" },
  { id: "4", title: "Professional Advanced: UI/UX Design", badge: "ONLINE", imgSrc: "/images/course_uiux.jpg", rating: "4.0" },
  { id: "5", title: "Professional Starter: AI and Machine Learning", badge: "ONLINE", imgSrc: "/images/course_ai.jpg", rating: "4.0" }
];

const CourseCarousel: React.FC<{ courses?: Course[] }> = ({ courses = defaultCourses }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const GAP = 12; // per container spec
  const CARD_W = 272;

  const [visibleCount, setVisibleCount] = useState<number>(1.05);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    function calc() {
      const el = containerRef.current;
      if (!el) return;
      const w = el.clientWidth;
      // determine visible count by breakpoints
      let visible = 1.05;
      if (window.innerWidth >= 1024) visible = 3.5;
      else if (window.innerWidth >= 768) visible = 2.2;
      setVisibleCount(visible);

      const totalWidth = courses.length * (CARD_W + GAP) - GAP;
      setIsOverflowing(totalWidth > w + 1);
    }

    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [courses.length]);

  const scrollBy = (dir: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(1, Math.floor(visibleCount));
    const delta = (CARD_W + GAP) * step * (dir === "left" ? -1 : 1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative group">
      {/* Nav buttons - show only if overflow */}
      {isOverflowing && (
        <>
          <button
            onClick={() => scrollBy("left")}
            aria-label="Prev courses"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 rounded-lg w-10 h-10 flex items-center justify-center bg-white/6 border border-[#E1E1E1]/20 backdrop-blur-sm text-[#031D4F] opacity-20 group-hover:opacity-60 hover:opacity-100 transition-opacity duration-200 shadow-none hover:shadow-sm"
          >
            <img src="/icons/corousel_navigateback.svg" alt="prev" className="w-3 h-3" />
          </button>

          <button
            onClick={() => scrollBy("right")}
            aria-label="Next courses"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 rounded-lg w-10 h-10 flex items-center justify-center bg-white/6 border border-[#E1E1E1]/20 backdrop-blur-sm text-[#031D4F] opacity-20 group-hover:opacity-60 hover:opacity-100 transition-opacity duration-200 shadow-none hover:shadow-sm"
          >
            <img src="/icons/corousel_navigatenext.svg" alt="next" className="w-3 h-3" />
          </button>
        </>
      )}

      <div
        ref={containerRef}
        className="flex gap-[12px] overflow-x-auto scroll-smooth pb-2 pt-2"
        style={{ WebkitOverflowScrolling: "touch", scrollBehavior: "smooth" }}
      >
        {courses.map((c) => (
          <div key={c.id} style={{ flex: "0 0 auto" }}>
            <CourseCard
              title={c.title}
              badge={c.badge}
              imgSrc={c.imgSrc}
              rating={c.rating}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCarousel;
