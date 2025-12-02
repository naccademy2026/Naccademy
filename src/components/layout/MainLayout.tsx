import React, { useState } from "react";
import Sidebar from "./default_Sidebar/sidebar";
import Header from "./header/header_Navbar";
import Footer from "./footer/footer";
// import "./MainLayout.css";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<string>("home");

  return (
    <div className="main-layout-container">
      <Header />
      <div className="main-layout-content">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="main-page-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;