import { useState, useRef, useEffect } from 'react';
import NQALogo from '../../../assets/images/NQALogo.svg';
import searchIconSrc from '../../../assets/icons/state_Search.svg';
import notificationIconSrc from '../../../assets/icons/state_Notification.svg';
import dropdownIcon from '../../../assets/icons/state_Dropdown.svg';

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
    <div className="sticky top-0 z-40 bg-white w-full">
      {/* Main Header */}
      <header className="border-b border-gray-300 w-full">
        <div className="h-[80px] flex items-center justify-between gap-4 w-full max-w-[1450px] mx-auto px-6">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={NQALogo} 
              alt="NammaQA" 
              className="h-8 w-auto"
              style={{ paddingLeft: "60px" }}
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
                className={`h-9 bg-gray-100 text-sm border outline-none transition-all duration-300 ease-in-out order-1 rounded-lg ${
                  showSearch 
                    ? "w-[220px] opacity-100 pointer-events-auto px-4 py-2 border-gray-300" 
                    : "w-0 opacity-0 pointer-events-none p-0 border-transparent"
                }`}
                mada-label="Search input"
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
            <button className="bg-transparent border-none cursor-pointer p-2 inline-flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors" aria-label="notifications">
              <img src={notificationIconSrc} alt="notifications" className="w-4 h-4" />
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
      <nav className="bg-white border-b border-gray-300 w-full">
        <div className="flex items-center justify-center h-12 w-full">
          <div className="flex items-center gap-8">
            {/* Community with Dropdown */}
            <div className="flex items-center gap-1 group cursor-pointer">
              <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
                Community
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            {/* nAcademy - Active */}
            <a href="#" className="no-underline text-[#031D4F] text-xl font-mada border-b-2 border-[#031D4F] pb-1 transition-colors">
              nAcademy
            </a>

            {/* Articles */}
            <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
              Articles
            </a>

            {/* Abyasa with Dropdown */}
            <div className="flex items-center gap-1 group cursor-pointer">
              <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
                Abyasa
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            {/* nCareer with Dropdown */}
            <div className="flex items-center gap-1 group cursor-pointer">
              <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
                nCareer
              </a>
              <img src={dropdownIcon} alt="dropdown" className="w-2 h-2" />
            </div>

            {/* Hire From Us */}
            <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
              Hire From Us
            </a>

            {/* Reach Out to Us */}
            <a href="#" className="no-underline text-gray-700 text-xl font-mada hover:text-gray-900 transition-colors">
              Reach Out to Us
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default MergedHeader;