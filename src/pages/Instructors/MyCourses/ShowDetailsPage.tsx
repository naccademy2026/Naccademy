import React from "react";
import { peopleData } from "../../../data/data";

const ShowPeopleView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div style={{ padding: "40px", background: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');
        .container {
          width: 1165px;
          margin: auto;
          font-family: 'Mada', sans-serif;
          padding-left: -40px;
          margin-left: 10px;
        }

        .section-header {
          width: 1165px;
          height: 67px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 12px;
          margin-left: 10px;
        }

        .list-container {
          width: 1165px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 30px;
          margin-left: 10px;
        }

        .person-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
          padding-left: 20px;
        }

        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
        }

        .circle-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #f3c2c2;
          color: #333;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 18px;
        }

        .back-btn {
          background: none;
          border: none;
          font-size: 16px;
          color: #1e3a8a;
          cursor: pointer;
          margin-bottom: 24px;
          margin-left: 10px;
        }
      `}</style>

      <div className="container">

        <button className="back-btn" onClick={onBack}>← Back</button>

        {/* Instructors Section */}
        <div className="section-header">Instructors</div>
        <div className="list-container" style={{ height: "132px" }}>
          {peopleData.instructors.map((inst) => (
            <div key={inst.id} className="person-row">
              {inst.avatar ? (
                <img src={inst.avatar} className="avatar" />
              ) : (
                <div className="circle-avatar">
                  {inst.name.charAt(0)}
                </div>
              )}
              <span>{inst.name}</span>
            </div>
          ))}
        </div>

        {/* Students Section */}
        <div className="section-header">Students</div>
        <div className="list-container">
          {peopleData.students.map((std) => (
            <div key={std.id} className="person-row">
              {std.avatar ? (
                <img src={std.avatar} className="avatar" />
              ) : (
                <div className="circle-avatar">
                  {std.name.charAt(0)}
                </div>
              )}
              <span>{std.name}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ShowPeopleView;
