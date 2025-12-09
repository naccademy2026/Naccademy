import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import homeIcon from "../../../assets/icons/state_Home.svg";
import classroomIcon from "../../../assets/icons/state_Classrooms.svg";
import attendanceIcon from "../../../assets/icons/state_Attendance.svg";
import profileIcon from "../../../assets/icons/state_Profile.svg";
import feedIcon from "../../../assets/icons/state_myFeed.svg";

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

//   const handleMenuClick = (item: MenuItem) => {
//     setActiveSection(item.id);
//     navigate(item.route);
//   };

//   const handleBackClick = () => {
//     navigate("/home"); // or "/instructor/home" if you prefer
//   };

  return (
    <aside style={{ 
      position: "fixed", 
      left: 0, 
      top: "130px",
      width: "280px",
      height: "calc(100vh - 130px)", 
      zIndex: 99,
      paddingTop: "0"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .sidebar-wrapper {
          width: 280px;
          margin-top: 20px;
          height: 100%;
          background: #ffffff;
          border-right: 1px solid #e5e7eb;
          padding-top: 24px;
          font-family: 'Mada', sans-serif;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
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
          font-size: 18px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s;
        }

        .back-button:hover {
          color: #111827;
        }

        .menu-container {
          flex: 1;
          padding: 0 20px;
          overflow-y: auto;
        }

        .menu-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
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
        }
      `}</style>

      <div className="sidebar-wrapper">
        {/* Back Button */}
        <button className="back-button" style={{ fontSize: "30px" }} onClick={() => navigate("/instructor/home")}>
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
                }}
              >
                <span className="menu-icon">
                  <img src={item.icon} alt={item.label} style={{ width: 22, height: 22 }} />
                </span>
                <span className="menu-label">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default InstructorSidebar;