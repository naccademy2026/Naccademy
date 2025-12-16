import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import NQALogo from '../../../assets/images/NQALogo.svg';
import searchIconSrc from '../../../assets/icons/state_GreySearchIcon.svg';
import notificationIconSrc from '../../../assets/icons/state_Notification.svg';
import dropdownIcon from '../../../assets/icons/state_Dropdown.svg';

interface HeaderProps {
  profileName?: string;
}

const MergedHeader: FC<HeaderProps> = ({
  profileName = "Aleena"
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showSearch) inputRef.current?.focus();
  }, [showSearch]);

  // const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  //   if (e.key === "Escape") setShowSearch(false);
  // };

  return (
    <div className="sticky top-0 z-40 bg-white w-full">
      {/* Main Header */}
      <header className="border-b border-gray-300 w-full">
        <div className="h-[80px] flex items-center justify-between w-full max-w-[1450px] mx-auto">
          
          {/* LEFT SIDE — LOGO */}
          <div className="flex items-center" style={{ marginLeft: "12px" }}>
            <img
              src={NQALogo}
              alt="NammaQA"
              className="h-8 w-auto"
            />
          </div>

          {/* RIGHT SIDE — NOTIFICATIONS + PROFILE */}
          <div className="flex items-center gap-6" style={{ marginRight: "4px" }}>

            {/* Notifications */}
            <button
              aria-label="notifications"
              className="
                w-[54px] h-[54px]
                bg-white
                border border-[#E1E1E1]
                rounded-full
                p-[13px]
                shadow-[0px_2px_4px_#0000001A]
                flex items-center justify-center
                cursor-pointer
                transition-all
              "
            >
              <img src={notificationIconSrc} alt="notifications" className="w-[20px] h-[20px]" />
            </button>

            {/* Profile Pill */}
            <div
              className="
                w-[138px] h-[54px]
                bg-white
                border border-[#E1E1E1]
                rounded-[28px]
                p-[12px]
                shadow-[0px_2px_4px_#0000001A]
                flex items-center
                gap-[10px]
                cursor-pointer
                transition-all
              "
            >
              {/* Profile Image */}
              <img
                src="https://via.placeholder.com/40"
                alt="profile"
                className="w-[32px] h-[32px] rounded-full object-cover"
              />

              {/* Name + Subtitle */}
              <div className="flex flex-col leading-tight">
                <span className="text-[#000] text-[14px] font-medium">{profileName}</span>
                {/* <span className="text-[#7A7A7A] text-[12px] -mt-[2px]">Instructor</span> */}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-300 w-full">
        <div className="flex items-center justify-between h-17 w-full">

          {/* LEFT SECTION → Search Bar */}
          <div className="flex items-center" style={{ marginLeft: "48px" }}>
            <div className="relative">
              <img
                src={searchIconSrc}
                alt="search"
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-70 pointer-events-none"
              />

              <input
                type="text"
                aria-label="Search"
                placeholder="Search"
                className="
                  h-10 w-[240px] 
                  bg-gray-100 border border-gray-300 
                  rounded-full text-sm 
                  pl-10 pr-4
                  outline-none
                  focus:ring-1 focus:ring-gray-400
                "
              />
            </div>
          </div>

          {/* RIGHT SECTION → Navigation Links */}
          <div className="flex items-center gap-8" style={{ marginRight: "48px" }}>
            
            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
                Community
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            <a href="#" className="text-[#031D4F] text-xl font-mada border-b-2 border-[#031D4F] pb-1">
              nAcademy
            </a>

            <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
              Articles
            </a>

            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
                Abyasa
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
                nCareer
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
              Hire From Us
            </a>

            <a href="#" className="text-gray-700 text-xl font-mada hover:text-gray-900">
              Reach Out to Us
            </a>

          </div>
        </div>
      </nav>
    </div>
  );
};

export default MergedHeader;