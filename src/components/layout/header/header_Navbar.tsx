import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useSidebar } from '../SidebarProvider';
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
  const [showSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toggle } = useSidebar();

  useEffect(() => {
    if (showSearch) inputRef.current?.focus();
  }, [showSearch]);

  return (
    <div className="sticky top-0 z-40 bg-white w-full">
      <style>{`
        @media (max-width: 1280px) {
          .nav-links {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .desktop-search {
            display: none;
          }
          
          .mobile-search {
            display: flex;
          }

          .profile-name {
            display: none;
          }

          .notification-btn {
            width: 44px;
            height: 44px;
          }

          .profile-pill {
            width: 44px;
            height: 44px;
            padding: 6px;
          }
        }

        @media (min-width: 769px) {
          .mobile-search {
            display: none;
          }
        }

        .mobile-menu-overlay {
          position: fixed;
          top: 128px;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 30;
        }

        .mobile-menu {
          position: fixed;
          top: 128px;
          left: 0;
          right: 0;
          background: white;
          border-bottom: 1px solid #e5e7eb;
          padding: 20px;
          z-index: 31;
          max-height: calc(100vh - 128px);
          overflow-y: auto;
        }

        .mobile-menu a {
          display: block;
          padding: 12px 16px;
          color: #374151;
          font-size: 18px;
          border-radius: 8px;
          transition: background-color 0.2s;
        }

        .mobile-menu a:hover {
          background-color: #f3f4f6;
        }

        .mobile-menu a.active {
          color: #031D4F;
          font-weight: 600;
        }
      `}</style>

      {/* Main Header */}
      <header className="border-b border-gray-300 w-full">
        <div className="h-[80px] flex items-center justify-between w-full px-3 sm:px-4 md:px-6 max-w-[1450px] mx-auto">
          
          {/* LEFT SIDE – LOGO */}
          <div className="flex items-center">
            <img
              src={NQALogo}
              alt="NammaQA"
              className="h-6 sm:h-7 md:h-8 w-auto"
            />
          </div>

          {/* RIGHT SIDE – NOTIFICATIONS + PROFILE */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6">

            {/* Notifications */}
            <button
              aria-label="notifications"
              className="
                notification-btn
                w-[44px] h-[44px]
                sm:w-[50px] sm:h-[50px]
                md:w-[54px] md:h-[54px]
                bg-white
                border border-[#E1E1E1]
                rounded-full
                p-[10px] sm:p-[12px] md:p-[13px]
                shadow-[0px_2px_4px_#0000001A]
                flex items-center justify-center
                cursor-pointer
                transition-all
                hover:shadow-md
              "
            >
              <img src={notificationIconSrc} alt="notifications" className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
            </button>

            {/* Profile Pill */}
            <div
              className="
                profile-pill
                w-[44px] h-[44px]
                sm:w-[120px] sm:h-[50px]
                md:w-[138px] md:h-[54px]
                bg-white
                border border-[#E1E1E1]
                rounded-[28px]
                p-[6px] sm:p-[10px] md:p-[12px]
                shadow-[0px_2px_4px_#0000001A]
                flex items-center
                justify-center sm:justify-start
                gap-[8px] sm:gap-[10px]
                cursor-pointer
                transition-all
                hover:shadow-md
              "
            >
              {/* Profile Image */}
              <img
                src="https://via.placeholder.com/40"
                alt="profile"
                className="w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] md:w-[32px] md:h-[32px] rounded-full object-cover flex-shrink-0"
              />

              {/* Name - Hidden on mobile */}
              <div className="profile-name hidden sm:flex flex-col leading-tight">
                <span className="text-[#000] text-[13px] md:text-[14px] font-medium">{profileName}</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-300 w-full">
        <div className="flex items-center justify-between h-[48px] md:h-[56px] lg:h-[64px] w-full px-3 sm:px-4 md:px-6">

          {/* LEFT SECTION – Mobile hamburger + Search Bar */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 lg:flex-none">
            {/* Hamburger for Sidebar: visible on screens below lg */}
            <button
              aria-label="Toggle sidebar"
              className="block lg:hidden w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-md flex items-center justify-center hover:bg-gray-100 focus:outline-none"
              onClick={() => toggle()}
            >
              <svg width="18" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-4">
                <path d="M0.75 1.25H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M0.75 7H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M0.75 12.75H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Desktop Search Bar */}
            <div className="desktop-search relative hidden md:block">
              <img
                src={searchIconSrc}
                alt="search"
                className="w-3.5 h-3.5 md:w-4 md:h-4 absolute left-2.5 md:left-3 top-1/2 -translate-y-1/2 opacity-70 pointer-events-none"
              />

              <input
                type="text"
                aria-label="Search"
                placeholder="Search"
                className="
                  h-8 md:h-9 lg:h-10 
                  w-[180px] md:w-[220px] lg:w-[240px]
                  bg-gray-100 border border-gray-300 
                  rounded-full text-xs md:text-sm 
                  pl-8 md:pl-9 lg:pl-10 pr-3 md:pr-4
                  outline-none
                  focus:ring-1 focus:ring-gray-400
                "
              />
            </div>

            {/* Mobile Search Icon */}
            <button 
              className="mobile-search md:hidden w-8 h-8 rounded-full bg-gray-100 items-center justify-center hover:bg-gray-200"
              aria-label="Search"
            >
              <img src={searchIconSrc} alt="search" className="w-4 h-4" />
            </button>
          </div>

          {/* RIGHT SECTION – Navigation Links (Desktop only) */}
          <div className="nav-links hidden xl:flex items-center gap-4 lg:gap-6 xl:gap-8">
            
            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
                Community
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
            </div>

            <a href="#" className="text-[#031D4F] text-base lg:text-lg xl:text-xl font-mada border-b-2 border-[#031D4F] pb-1">
              nAcademy
            </a>

            <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
              Articles
            </a>

            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
                Abyasa
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
            </div>

            <div className="flex items-center gap-1 cursor-pointer">
              <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
                nCareer
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
            </div>

            <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
              Hire From Us
            </a>

            <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
              Reach Out to Us
            </a>

          </div>

          {/* Mobile Menu Hamburger (for nav links) */}
          <button
            className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-md flex items-center justify-center hover:bg-gray-100"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle menu"
          >
            {showMobileMenu ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L16 16M2 16L16 2" stroke="#031D4F" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0.75 1.25H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M0.75 7H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M0.75 12.75H19.25" stroke="#031D4F" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
          </button>

        </div>

        {/* Mobile Navigation Menu */}
        {showMobileMenu && (
          <>
            <div className="mobile-menu-overlay xl:hidden" onClick={() => setShowMobileMenu(false)} />
            <div className="mobile-menu xl:hidden">
              <div className="flex flex-col gap-2">
                <a href="#" className="active">nAcademy</a>
                <a href="#">Community</a>
                <a href="#">Articles</a>
                <a href="#">Abyasa</a>
                <a href="#">nCareer</a>
                <a href="#">Hire From Us</a>
                <a href="#">Reach Out to Us</a>
              </div>
            </div>
          </>
        )}
      </nav>
    </div>
  );
};

export default MergedHeader;