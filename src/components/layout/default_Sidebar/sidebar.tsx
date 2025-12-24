// src/components/layout/Sidebar.tsx
import React, { useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useSidebar } from "../SidebarProvider";
import homeIcon from "../../../assets/icons/state_Home.svg";
import exploreIcon from "../../../assets/icons/state_Explore.svg";
import classroomIcon from "../../../assets/icons/state_Classrooms.svg";
import attendanceIcon from "../../../assets/icons/state_Attendance.svg";
import placementIcon from "../../../assets/icons/state_Placements.svg";
import profileIcon from "../../../assets/icons/state_Profile.svg";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, isDesktop, close } = useSidebar();

  const menuItems: MenuItem[] = [
    { id: "home", label: "Home", icon: homeIcon, route: "/home" },
    { id: "explore", label: "Explore Courses", icon: exploreIcon, route: "/explore" },
    { id: "classrooms", label: "My Classrooms", icon: classroomIcon, route: "/classrooms" },
    { id: "attendance", label: "Attendance", icon: attendanceIcon, route: "/attendance" },
    { id: "placements", label: "Placements", icon: placementIcon, route: "/placements" },
    { id: "profile", label: "My Nacademy Profile", icon: profileIcon, route: "/profile" }
  ];

  // Update active section based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = menuItems.find(item => currentPath.startsWith(item.route));
    if (activeItem) {
      setActiveSection(activeItem.id);
    }
  }, [location.pathname]);

  const handleBackClick = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/home");
    }
  };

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
            padding: 8px 16px !important;
          }

          .menu-item {
            font-size: 14px !important;
            padding: 8px 12px !important;
          }

          .menu-icon {
            width: 18px !important;
            height: 18px !important;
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
          color: #000000;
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
          color: #000000;
          transition: all 0.2s;
          font-weight: 400;
          text-decoration: none;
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
        <button className="back-button" onClick={handleBackClick} title="Go back">
          ← <span>nAcademy</span>
        </button>

        {/* Menu Items */}
        <nav className="menu-container">
          <div className="menu-list">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                onClick={() => {
                  setActiveSection(item.id);
                  if (!isDesktop) close();
                }}
                className={`menu-item ${activeSection === item.id ? "active" : ""}`}
              >
                <span className="menu-icon">
                  <img src={item.icon} alt={item.label} />
                </span>
                <span className="menu-label">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;