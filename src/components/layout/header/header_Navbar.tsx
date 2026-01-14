import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();

  // Community dropdown states
  const [showCommunityMenu, setShowCommunityMenu] = useState(false);
  const [showNConnectSubmenu, setShowNConnectSubmenu] = useState(false);
  const communityRef = useRef<HTMLDivElement>(null);

  // Abyasa dropdown states
  const [showAbyasaMenu, setShowAbyasaMenu] = useState(false);
  const [showAbyasaQATools, setShowAbyasaQATools] = useState(false);
  const [showAbyasaPractice, setShowAbyasaPractice] = useState(false);
  const [showAbyasaQuiz, setShowAbyasaQuiz] = useState(false);
  const abyasaRef = useRef<HTMLDivElement>(null);

  // nCareer dropdown states
  const [showNCareerMenu, setShowNCareerMenu] = useState(false);
  const [showNCareerInterviewSubmenu, setShowNCareerInterviewSubmenu] = useState(false);
  const ncareerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as Node;
      if (communityRef.current && communityRef.current.contains(target)) return;
      if (abyasaRef.current && abyasaRef.current.contains(target)) return;
      if (ncareerRef.current && ncareerRef.current.contains(target)) return;

      setShowCommunityMenu(false);
      setShowNConnectSubmenu(false);
      setShowAbyasaMenu(false);
      setShowAbyasaQATools(false);
      setShowAbyasaPractice(false);
      setShowAbyasaQuiz(false);
      setShowNCareerMenu(false);
      setShowNCareerInterviewSubmenu(false);
    }

    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setShowCommunityMenu(false);
        setShowNConnectSubmenu(false);
        setShowAbyasaMenu(false);
        setShowAbyasaQATools(false);
        setShowAbyasaPractice(false);
        setShowAbyasaQuiz(false);
        setShowNCareerMenu(false);
        setShowNCareerInterviewSubmenu(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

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

        /* Dropdown menus for desktop nav */
        .dropdown-menu {
          min-width: 200px;
        }

        .dropdown-menu button {
          background: transparent;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'Mada', sans-serif;
          cursor: pointer;
        }

        .dropdown-menu button:focus {
          outline: none;
          box-shadow: inset 0 0 0 2px rgba(3,29,79,0.06);
        }

        .dropdown-submenu {
          min-width: 180px;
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

            {/* Community with dropdown */}
            <div className="relative" ref={communityRef}>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { navigate('/community'); setShowCommunityMenu(false); }}
                  className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900"
                >
                  Community
                </button>
                <button
                  aria-expanded={showCommunityMenu}
                  aria-label="toggle community menu"
                  onClick={(e) => { e.stopPropagation(); setShowCommunityMenu(s => !s); }}
                  className="w-5 h-5 flex items-center justify-center"
                >
                  <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                </button>
              </div>

              {showCommunityMenu && (
                <div className="dropdown-menu absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded shadow-md z-40 w-[220px]">
                  <div className="flex flex-col py-2">
                    <button onClick={() => { navigate('/community/parichaya'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Parichaya</button>
                    <button onClick={() => { navigate('/community/gronet'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Gronet</button>

                    {/* nConnect with nested submenu */}
                    <div className="relative group">
                      <button
                        onMouseEnter={() => setShowNConnectSubmenu(true)}
                        onMouseLeave={() => setShowNConnectSubmenu(false)}
                        onClick={() => setShowNConnectSubmenu(s => !s)}
                        className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-700 hover:bg-gray-50"
                      >
                        <span>nConnect</span>
                        <span className="text-gray-400">→</span>
                      </button>

                      {showNConnectSubmenu && (
                        <div className="dropdown-submenu absolute top-0 left-full ml-2 bg-white border border-gray-200 rounded shadow-md w-[200px]">
                          <button onClick={() => { navigate('/community/nconnect/meetup'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Meetup</button>
                          <button onClick={() => { navigate('/community/nconnect/hackathon'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Hackathon</button>
                          <button onClick={() => { navigate('/community/nconnect/workshop'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Workshop</button>
                          <button onClick={() => { navigate('/community/nconnect/special-event'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Special Event</button>
                          <button onClick={() => { navigate('/community/nconnect/xpertzone'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Xpertzone</button>
                        </div>
                      )}
                    </div>

                    <button onClick={() => { navigate('/community/success-stories'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Success Stories</button>
                    <button onClick={() => { navigate('/community/testimonials'); setShowCommunityMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Testimonials</button>
                  </div>
                </div>
              )}
            </div>

            <a href="#" className="text-[#031D4F] text-base lg:text-lg xl:text-xl font-mada border-b-2 border-[#031D4F] pb-1">
              nAcademy
            </a>

            <a href="#" className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900">
              Articles
            </a>

            {/* Abyasa with dropdown (click caret to toggle; click label to navigate) */}
            <div className="relative" ref={abyasaRef}>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { navigate('/abyasa'); setShowCommunityMenu(false); setShowAbyasaMenu(false); }}
                  className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900"
                >
                  Abyasa
                </button>
                <button
                  aria-expanded={false}
                  aria-label="toggle abyasa menu"
                  onClick={(e) => { e.stopPropagation(); setShowAbyasaMenu(s => !s); }}
                  className="w-5 h-5 flex items-center justify-center"
                >
                  <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                </button>
              </div>

              {showAbyasaMenu && (
                <div className="dropdown-menu absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded shadow-md z-40 w-[240px]">
                  <div className="flex flex-col py-2">
                    <button onClick={() => { navigate('/abyasa/programming-compiler'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Programming Compiler</button>

                    {/* QA Tools with submenu */}
                    <div className="relative">
                      <button
                        onClick={() => setShowAbyasaQATools(s => !s)}
                        className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-700 hover:bg-gray-50"
                      >
                        <span>QA Tools</span>
                        <span className="text-gray-400">→</span>
                      </button>

                      {showAbyasaQATools && (
                        <div className="dropdown-submenu absolute top-0 left-full ml-2 bg-white border border-gray-200 rounded shadow-md w-[200px]">
                          <button onClick={() => { navigate('/abyasa/qa-tools/testcase-management'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Testcase Management</button>
                          <button onClick={() => { navigate('/abyasa/qa-tools/quiz-management'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Quiz Management</button>
                        </div>
                      )}
                    </div>

                    {/* Practice with submenu */}
                    <div className="relative">
                      <button
                        onClick={() => setShowAbyasaPractice(s => !s)}
                        className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-700 hover:bg-gray-50"
                      >
                        <span>Practice</span>
                        <span className="text-gray-400">→</span>
                      </button>

                      {showAbyasaPractice && (
                        <div className="dropdown-submenu absolute top-0 left-full ml-2 bg-white border border-gray-200 rounded shadow-md w-[220px]">
                          <button onClick={() => { navigate('/abyasa/practice/daily'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Website</button>
                          <button onClick={() => { navigate('/abyasa/practice/archive'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">API</button>
                          <button onClick={() => { navigate('/abyasa/practice/leaderboard'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">SQL</button>
                        </div>
                      )}
                    </div>

                    <div className="relative">
                      <button
                        onClick={() => setShowAbyasaQuiz(s => !s)}
                        className="w-full text-left px-4 py-2 flex items-center justify-between text-gray-700 hover:bg-gray-50"
                      >
                        <span>Quiz of the Day</span>
                        <span className="text-gray-400">→</span>
                      </button>

                      {showAbyasaQuiz && (
                        <div className="dropdown-submenu absolute top-0 left-full ml-2 bg-white border border-gray-200 rounded shadow-md w-[200px]">
                          <button onClick={() => { navigate('/abyasa/quiz-of-the-day/tech'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Tech</button>
                          <button onClick={() => { navigate('/abyasa/quiz-of-the-day/coding'); setShowAbyasaMenu(false); }} className="text-left px-4 py-2 text-gray-700 hover:bg-gray-50">Coding</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* nCareer with dropdown */}
            <div className="relative" ref={ncareerRef}>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { navigate('/ncareer'); setShowNCareerMenu(false); }}
                  className="text-gray-700 text-base lg:text-lg xl:text-xl font-mada hover:text-gray-900"
                >
                  nCareer
                </button>
                <button
                  aria-expanded={showNCareerMenu}
                  aria-label="toggle nCareer menu"
                  onClick={(e) => { e.stopPropagation(); setShowNCareerMenu(s => !s); }}
                  className="w-5 h-5 flex items-center justify-center"
                >
                  <img src={dropdownIcon} alt="dropdown" className="w-1.5 h-1.5 lg:w-2 lg:h-2" />
                </button>
              </div>

              {showNCareerMenu && (
                <div className="dropdown-menu absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded shadow-md z-40 w-[320px]">
                  <div className="flex flex-col py-2">
                    <button onClick={() => { navigate('/ncareer/jobs'); setShowNCareerMenu(false); }} className="text-left px-6 py-4 text-gray-700 hover:bg-gray-50 text-lg">Jobs</button>

                    <div className="relative">
                      <button
                        onMouseEnter={() => setShowNCareerInterviewSubmenu(true)}
                        onMouseLeave={() => setShowNCareerInterviewSubmenu(false)}
                        onClick={() => setShowNCareerInterviewSubmenu(s => !s)}
                        className="w-full text-left px-6 py-4 flex items-center justify-between text-gray-700 hover:bg-gray-50 text-lg"
                      >
                        <span>Interview Questions</span>
                        <span className="text-gray-400">→</span>
                      </button>

                      {showNCareerInterviewSubmenu && (
                        <div className="dropdown-submenu absolute top-0 left-full ml-2 bg-white border border-gray-200 rounded shadow-md w-[240px]">
                          <button onClick={() => { navigate('/ncareer/interview-questions/general'); setShowNCareerMenu(false); }} className="text-left px-6 py-4 text-gray-700 hover:bg-gray-50 text-lg">General Questions</button>
                          <button onClick={() => { navigate('/ncareer/interview-questions/latest'); setShowNCareerMenu(false); }} className="text-left px-6 py-4 text-gray-700 hover:bg-gray-50 text-lg">Latest Questions</button>
                        </div>
                      )}
                    </div>

                    <button onClick={() => { navigate('/ncareer/bowizzy'); setShowNCareerMenu(false); }} className="text-left px-6 py-4 text-gray-700 hover:bg-gray-50 text-lg">BoWizzy</button>
                    <button onClick={() => { navigate('/ncareer/nstore'); setShowNCareerMenu(false); }} className="text-left px-6 py-4 text-gray-700 hover:bg-gray-50 text-lg">nStore</button>
                  </div>
                </div>
              )}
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
                <a href="/community">Community</a>
                <a href="#">Articles</a>
                <a href="/abyasa">Abyasa</a>
                <a href="/ncareer">nCareer</a>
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