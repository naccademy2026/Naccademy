import React, { useState, useRef, useEffect } from "react";

// You'll need to import your SVG assets or replace with actual paths
// import LogoImage from "../assets/Logo Image.svg";
// import Notifications from "../assets/Notifications Icon.svg";
// import SearchIcon from "../assets/Vector.svg";

interface HeaderProps {
  logoSrc?: string;
  notificationIconSrc?: string;
  searchIconSrc?: string;
  profileName?: string;
}

const MergedHeader: React.FC<HeaderProps> = ({
  logoSrc = "D:\\NammaQA\\nAccademy_react\\src\\assets\\images\\image_NQALogo.svg",
  notificationIconSrc = "D:\\NammaQA\\nAccademy_react\\src\\assets\\icons\\state_Notification.svg",
  searchIconSrc = "D:\\NammaQA\\nAccademy_react\\src\\assets\\icons\\state_Search.svg",
  profileName = "Aleena"
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showSearch) inputRef.current?.focus();
  }, [showSearch]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setShowSearch(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Main Header */}
      <header className="bg-white border-b border-black">
        <div className="max-w-[1100px] mx-auto h-[90px] flex items-center justify-between px-[18px] gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={logoSrc} 
              alt="NammaQA" 
              className="h-9"
            />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">
            {/* Search Box */}
            <div className="relative flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search"
                className={`h-9 rounded-full bg-[#F7F8FA] text-sm border outline-none transition-all duration-300 ease-in-out order-1 ${
                  showSearch 
                    ? "w-[200px] md:w-[200px] opacity-100 pointer-events-auto px-3 border-[#E6E6E6]" 
                    : "w-0 opacity-0 pointer-events-none p-0 border-transparent"
                }`}
                aria-label="Search input"
                onKeyDown={handleKeyDown}
              />

              <button
                className="bg-transparent border-none cursor-pointer p-2 inline-flex items-center justify-center rounded-lg order-2"
                aria-label={showSearch ? "Close search" : "Open search"}
                onClick={() => setShowSearch(s => !s)}
              >
                <img src={searchIconSrc} alt="" className="w-[18px] h-[18px] block" />
              </button>
            </div>

            {/* Notifications */}
            <button className="bg-transparent border-none cursor-pointer p-1.5" aria-label="notifications">
              <img src={notificationIconSrc} alt="notifications" className="w-[22px] h-[22px]" />
            </button>

            {/* Profile Pill */}
            <div className="flex items-center gap-2 bg-white rounded-full py-1.5 px-2.5 border border-[#f0f0f0]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#ecd5c5] to-[#c6e0ff]" />
              <span className="font-semibold text-[#222] text-sm">{profileName}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Second Header / Navigation */}
      <div className="bg-[#f5f5f5] py-2.5 px-5 border-b border-black">
        <nav className="flex gap-[50px] items-center justify-center">
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            Community
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            nAcademy
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            Articles
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            Abyasa
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            nCareer
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            Hire From Us
          </a>
          <a href="#" className="no-underline text-[#333] text-lg font-normal hover:text-black transition-colors">
            Reach Out to Us
          </a>
        </nav>
      </div>
    </div>
  );
};

export default MergedHeader;