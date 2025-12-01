// src/components/layout/Sidebar.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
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

  const menuItems: MenuItem[] = [
    { id: "home", label: "Home", icon: homeIcon, route: "/home" },
    { id: "explore", label: "Explore Courses", icon: exploreIcon, route: "/explore" },
    { id: "classrooms", label: "My Classrooms", icon: classroomIcon, route: "/classrooms" },
    { id: "attendance", label: "Attendance", icon: attendanceIcon, route: "/attendance" },
    { id: "placements", label: "Placements", icon: placementIcon, route: "/placements" },
    { id: "profile", label: "My Nacademy Profile", icon: profileIcon, route: "/profile" }
  ];

  const handleMenuClick = (item: MenuItem) => {
    setActiveSection(item.id);
    navigate(item.route);
  };

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-screen overflow-y-auto">
      {/* Sidebar Header with Back Arrow */}
      <div className="py-8 px-6 border-b border-gray-200 flex items-center gap-2">
        <button className="text-gray-600 hover:text-gray-900 transition-colors text-xl p-0 bg-none border-none cursor-pointer">
          ←
        </button>
        <h3 className="text-lg font-semibold text-gray-900 m-0">nAcademy</h3>
      </div>

      {/* Navigation Items */}
      <nav className="py-6 px-0">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item)}
            className={`w-full flex items-center gap-4 py-4 px-6 cursor-pointer transition-all duration-200 text-left border-l-4 ${
              activeSection === item.id
                ? "bg-white border-l-gray-900 text-gray-900"
                : "bg-white border-l-transparent text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <img
              src={item.icon}
              alt={item.label}
              className="w-5 h-5 object-contain flex-shrink-0"
            />
            <span className={`text-sm font-medium whitespace-nowrap ${
              activeSection === item.id ? "font-semibold" : "font-normal"
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;