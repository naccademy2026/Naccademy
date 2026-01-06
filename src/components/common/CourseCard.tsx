import React from "react";

interface Props {
  title: string;
  subtitle?: string;
  badge?: string;
  imgSrc?: string;
  rating?: string | number;
}

const CourseCard: React.FC<Props> = ({ title, subtitle, badge, imgSrc, rating }) => {
  return (
    <article
      role="group"
      aria-label={title}
      className="w-[272px] h-[412px] bg-white border border-[#E1E1E1] rounded-[20px] flex flex-col items-center box-border pb-5"
    >
      {/* Top image (exact size) */}
      <div className="w-[252px] h-[165.0248px] rounded-[20px] overflow-hidden mt-3 flex-shrink-0">
        <img
          src={imgSrc ?? "/images/placeholder_course.jpg"}
          alt={title}
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Content area (exact size) */}
      <div className="w-[207px] h-[201px] flex flex-col justify-between items-start pt-2 box-border">
        {badge && (
          <div className="bg-[#E6F7EF] text-[#00804A] px-3 py-[6px] rounded-[12px] text-[12px] font-semibold inline-block">
            {badge}
          </div>
        )}

        <h3
          className="font-mada font-semibold text-[20px] leading-[24px] m-0 text-[#031D4F]"
          style={{ overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", textOverflow: "ellipsis" }}
        >
          {title}
        </h3>

        {subtitle && <p className="m-0 text-[#6B7280] text-[13px] truncate">{subtitle}</p>}

        <div className="flex items-center gap-2 w-full">
          <div className="flex items-center gap-1 w-[94px] h-[26px]">
            {/* star icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#F59E0B" />
            </svg>
            <span className="font-mada font-medium text-[20px] leading-[100%]">{rating ?? "4.0"}</span>
          </div>

        </div>

        <div className="w-full flex justify-center">
          <button
            type="button"
            className="w-[208px] h-[40px] rounded-full px-3 bg-[#031D4F] text-white font-semibold border-none cursor-pointer"
          >
            Enroll now
          </button>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;