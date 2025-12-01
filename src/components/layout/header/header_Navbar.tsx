import React, { useState, useRef, useEffect } from "react";
import notificationIconSrc from "../../../assets/icons/state_Notification.svg";
import searchIconSrc from "../../../assets/icons/state_Search.svg";

interface HeaderProps {
  profileName?: string;
}

const MergedHeader: React.FC<HeaderProps> = ({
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
    <div className="sticky top-0 z-40 bg-white">
      {/* Main Header */}
      <header className="border-b border-gray-300">
        <div className="h-[60px] flex items-center justify-between px-6 gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/NQALogo.svg" 
              alt="NammaQA" 
              className="h-8 w-auto"
            />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6 ml-auto">
            {/* Search Box */}
            <div className="relative flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search"
                className={`h-9 rounded-full bg-gray-100 text-sm border outline-none transition-all duration-300 ease-in-out order-1 ${
                  showSearch 
                    ? "w-[220px] opacity-100 pointer-events-auto px-4 border-gray-300" 
                    : "w-0 opacity-0 pointer-events-none p-0 border-transparent"
                }`}
                aria-label="Search input"
                onKeyDown={handleKeyDown}
              />

              <button
                className="bg-transparent border-none cursor-pointer p-2 inline-flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors order-2"
                aria-label={showSearch ? "Close search" : "Open search"}
                onClick={() => setShowSearch(s => !s)}
              >
                <img src={searchIconSrc} alt="" className="w-5 h-5" />
              </button>
            </div>

            {/* Notifications */}
            <button className="bg-transparent border-none cursor-pointer p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="notifications">
              <img src={notificationIconSrc} alt="notifications" className="w-6 h-6" />
            </button>

            {/* Profile Pill */}
            <div className="flex items-center gap-3 bg-white rounded-full py-1.5 px-3 border border-gray-200 hover:shadow-sm transition-shadow">
              <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#ecd5c5] to-[#c6e0ff]" />
              <span className="font-semibold text-gray-900 text-sm whitespace-nowrap">{profileName}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-300">
        <div className="px-6 flex items-center h-12 gap-8">
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            Community
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            nAcademy
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            Articles
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            Abyasa
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            nCareer
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            Hire From Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
          <a href="#" className="no-underline text-gray-700 text-sm font-normal hover:text-gray-900 transition-colors relative group">
            Reach Out to Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all"></span>
          </a>
        </div>
      </nav>
    </div>
  );
};

export default MergedHeader;