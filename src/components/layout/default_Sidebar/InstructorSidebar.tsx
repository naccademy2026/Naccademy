import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSidebar } from "../SidebarProvider";

import homeIcon from "../../../assets/icons/state_Home.svg";
import classroomIcon from "../../../assets/icons/state_Classrooms.svg";
import attendanceIcon from "../../../assets/icons/state_Attendance.svg";
import profileIcon from "../../../assets/icons/state_Profile.svg";
import feedIcon from "../../../assets/icons/state_myfeed.svg";

interface InstructorSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

const InstructorSidebar: React.FC<InstructorSidebarProps> = ({
  activeSection,
  setActiveSection,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, isDesktop, close } = useSidebar();

  const menuItems: MenuItem[] = [
    { id: "home", label: "Home", icon: homeIcon, route: "/instructor/home" },
    {
      id: "courses",
      label: "My Courses",
      icon: classroomIcon,
      route: "/instructor/courses",
    },
    {
      id: "feed",
      label: "My Feed",
      icon: feedIcon,
      route: "/instructor/feed",
    },
    {
      id: "attendance",
      label: "Attendance",
      icon: attendanceIcon,
      route: "/instructor/attendance",
    },
    {
      id: "profile",
      label: "My Profile",
      icon: profileIcon,
      route: "/instructor/profile",
    },
  ];

  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = menuItems.find((item) =>
      currentPath.startsWith(item.route)
    );
    if (activeItem) {
      setActiveSection(activeItem.id);
    }
  }, [location.pathname]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .sidebar-wrapper {
          position: fixed;
          left: 0;
          top: 128px;
          width: 280px;
          height: calc(100vh - 128px);
          background: #ffffff;
          border-right: 1px solid #e5e7eb;
          padding-top: 24px;
          font-family: 'Mada', sans-serif;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          z-index: 35;
          transition: transform 0.3s ease;
        }

        /* Tablet: 768px - 1023px */
        @media (max-width: 1023px) {
          .sidebar-wrapper {
            top: 128px;
            transform: translateX(-100%);
            width: 280px;
            height: calc(100vh - 128px);
            box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
          }

          .sidebar-wrapper.open {
            transform: translateX(0);
          }
        }

        /* Mobile: below 768px */
        @media (max-width: 767px) {
          .sidebar-wrapper {
            top: 128px;
            width: 260px;
            height: calc(100vh - 128px);
            padding-top: 16px;
          }

          .back-button {
            font-size: 24px !important;
            padding: 10px 20px !important;
            margin-bottom: 24px !important;
          }

          .menu-item {
            font-size: 15px !important;
            padding: 10px 14px !important;
          }

          .menu-icon {
            width: 20px !important;
            height: 20px !important;
          }
        }

        /* Small mobile: below 480px */
        @media (max-width: 479px) {
          .sidebar-wrapper {
            width: 240px;
          }

          .back-button {
            font-size: 22px !important;
          }

          .menu-item {
            font-size: 14px !important;
          }
        }

        /* Desktop: show sidebar by default on xl screens */
        @media (min-width: 1280px) {
          .sidebar-wrapper {
            transform: translateX(0);
          }
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 24px;
          margin-bottom: 32px;
          background: none;
          border: none;
          color: #374151;
          font-size: 28px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-button:hover {
          color: #111827;
          background-color: #f9fafb;
        }

        .back-button:active {
          transform: scale(0.98);
        }

        .menu-container {
          flex: 1;
          padding: 0 20px;
          overflow-y: auto;
        }

        .menu-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 16px;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          cursor: pointer;
          font-size: 16px;
          color: #4b5563;
          transition: all 0.2s;
          font-weight: 400;
          border-radius: 8px;
        }

        .menu-item:hover {
          background-color: #f3f4f6;
        }

        .menu-item.active {
          color: #1e3a8a;
          font-weight: 600;
          background-color: #eff6ff;
        }

        .menu-item.active .menu-label {
          border-bottom: 2px solid #1e3a8a;
          padding-bottom: 2px;
        }

        .menu-icon {
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .menu-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      `}</style>

      {/* Mobile overlay - sits below the header */}
      {(!isDesktop && isOpen) && (
        <div
          className="fixed left-0 right-0 bottom-0 top-[128px] bg-black/40 z-30"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar-wrapper ${isDesktop || isOpen ? "open" : ""}`}>
        {/* Back Button */}
        <button 
          className="back-button" 
          onClick={() => navigate(-1)}
          title="Go back"
        >
          ← <span>nAcademy</span>
        </button>

        {/* Menu Items */}
        <nav className="menu-container">
          <div className="menu-list">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`menu-item ${activeSection === item.id ? "active" : ""}`}
                onClick={() => {
                  setActiveSection(item.id);
                  navigate(item.route);
                  if (!isDesktop) close();
                }}
              >
                <span className="menu-icon">
                  <img src={item.icon} alt={item.label} />
                </span>
                <span className="menu-label">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default InstructorSidebar;