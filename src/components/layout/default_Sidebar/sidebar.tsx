// src/components/layout/Sidebar.tsx
import React, { useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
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

  // ✅ Enhanced back button - goes to previous page in history
  const handleBackClick = () => {
    // Check if there's history to go back to
    if (window.history.length > 1) {
      navigate(-1); // Go back to previous page
    } else {
      navigate("/home"); // Fallback to home if no history
    }
  };

  return (
    <>
      {/* Inject Mada font + styles */}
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
          padding-top: 40px;
          font-family: 'Mada', sans-serif;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          z-index: 30;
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
          transition: color 0.2s;
        }

        .back-button:hover {
          color: #111827;
        }

        .back-button:active {
          transform: scale(0.98);
        }

        .menu-container {
          flex: 1;
          padding: 0 20px;
        }

        .menu-list {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 6px 16px;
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
        }

        .menu-item:hover {
          background-color: #f9fafb;
        }

        .menu-item.active {
          color: #1e3a8a;
          font-weight: 600;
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
      `}</style>

      <aside className="sidebar-wrapper">
        {/* Back Button - Now navigates to previous page */}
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
                onClick={() => setActiveSection(item.id)}
                className={`menu-item ${activeSection === item.id ? "active" : ""}`}
              >
                <span className="menu-icon">
                  <img src={item.icon} alt={item.label} style={{ width: 22, height: 22 }} />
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