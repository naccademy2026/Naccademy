// src/components/layout/Sidebar.tsx
import React from "react";
import attendanceIcon from "../../../assets/icons/state_Attendance.svg";
import placementIcon from "../../../assets/icons/state_Placements.svg";
import classroomIcon from "../../../assets/icons/state_Classrooms.svg";
import profileIcon from "../../../assets/icons/state_Profile.svg";
import exploreIcon from "../../../assets/icons/state_Explore.svg";
import homeIcon from "../../../assets/icons/state_Home.svg";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems: MenuItem[] = [
    { id: "home", label: "Home", icon: homeIcon },
    { id: "explore", label: "Explore Courses", icon: exploreIcon },
    { id: "classrooms", label: "My Classrooms", icon: classroomIcon },
    { id: "attendance", label: "Attendance", icon: attendanceIcon },
    { id: "placements", label: "Placements", icon: placementIcon },
    { id: "profile", label: "My Nacademy Profile", icon: profileIcon }
  ];

  return (
    <div className="w-5 min-w-[20px] bg-white border-r border-[#E0E0E0] h-screen flex flex-col justify-center sticky top-[90px] left-0">
      <div className="py-6 px-5 flex justify-start items-center mt-[100px]">
        <h3 className="text-xl font-bold text-black m-0">nAcademy</h3>
      </div>
      
      <nav className="flex-1 py-4 h-screen">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3.5 py-3 px-[18px] cursor-pointer transition-all duration-200 relative ${
              activeSection === item.id
                ? "bg-[#F5F5F5] text-black font-semibold"
                : "text-[#666] hover:bg-[#F5F5F5] hover:text-black"
            }`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="inline-flex items-center justify-center">
              <img 
                src={item.icon} 
                alt={item.label}
                className="w-5 h-5 block object-contain"
              />
            </span>
            <span className={`text-sm relative inline-block ${
              activeSection === item.id
                ? "after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-[-4px] after:h-[1px] after:bg-[#031D4F] after:rounded-[2px]"
                : ""
            }`}>
              {item.label}
            </span>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;