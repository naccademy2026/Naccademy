import React from "react";
import {
  sliderImages,
  ongoingBatches,
  upcomingBatches,
  AttendanceData,
} from "../../data/data";

const InstructorHome: React.FC = () => {
  return (
    <div style={{ padding: "25px" }}>
      <h2 style={{ fontSize: "22px", fontWeight: 600 }}>
        Instructor Home
      </h2>

      <p style={{ color: "#6b7280" }}>
        This is the Instructor Home page.
      </p>
    </div>
  );
};

export default InstructorHome;
