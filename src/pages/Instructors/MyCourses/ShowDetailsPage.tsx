import React from "react";
import { peopleData } from "../../../data/data";

const ShowPeopleView: React.FC<{ onBack: () => void }> = () => {
  return (
    <div style={{ padding: "40px", background: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        .container {
          max-width: 1165px;
          width: 100%;
          margin: 0 auto;
          font-family: 'Mada', sans-serif;
          padding: 0 10px;
        }

        .section-header {
          width: 100%;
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
        }

        .list-container {
          width: 100%;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 30px;
          min-height: 80px;
        }

        .instructors-container {
          height: auto;
          min-height: 132px;
        }

        .person-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
          padding-left: 20px;
        }

        .person-row:last-child {
          margin-bottom: 0;
        }

        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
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
          flex-shrink: 0;
        }

        .person-name {
          font-size: 16px;
          color: #1f2937;
          word-break: break-word;
        }

        .back-btn {
          background: none;
          border: none;
          font-size: 16px;
          color: #1e3a8a;
          cursor: pointer;
          margin-bottom: 24px;
          padding: 8px 0;
          font-weight: 500;
        }

        .back-btn:hover {
          text-decoration: underline;
        }

        /* Tablet Responsive (768px - 1023px) */
        @media (max-width: 1023px) and (min-width: 768px) {
          .container {
            padding: 0 16px;
          }

          .section-header {
            height: 60px;
            font-size: 20px;
            padding: 0 18px;
            margin-bottom: 10px;
          }

          .list-container {
            padding: 18px;
            margin-bottom: 24px;
          }

          .person-row {
            padding-left: 16px;
            gap: 12px;
            margin-bottom: 12px;
          }

          .avatar,
          .circle-avatar {
            width: 40px;
            height: 40px;
          }

          .circle-avatar {
            font-size: 17px;
          }

          .person-name {
            font-size: 15px;
          }

          .back-btn {
            font-size: 15px;
            margin-bottom: 20px;
          }
        }

        /* Mobile Responsive (max-width: 767px) */
        @media (max-width: 767px) {
          div[style*="padding: 40px"] {
            padding: 24px 12px !important;
          }

          .container {
            padding: 0 8px;
          }

          .section-header {
            height: 56px;
            font-size: 18px;
            padding: 0 16px;
            margin-bottom: 10px;
            border-radius: 6px;
          }

          .list-container {
            padding: 16px 12px;
            margin-bottom: 20px;
            border-radius: 6px;
          }

          .instructors-container {
            min-height: 100px;
          }

          .person-row {
            padding-left: 8px;
            gap: 12px;
            margin-bottom: 12px;
          }

          .avatar,
          .circle-avatar {
            width: 38px;
            height: 38px;
          }

          .circle-avatar {
            font-size: 16px;
          }

          .person-name {
            font-size: 14px;
          }

          .back-btn {
            font-size: 14px;
            margin-bottom: 16px;
            padding: 6px 0;
          }
        }

        /* Small Mobile (max-width: 480px) */
        @media (max-width: 480px) {
          div[style*="padding: 40px"] {
            padding: 20px 10px !important;
          }

          .container {
            padding: 0 6px;
          }

          .section-header {
            height: 52px;
            font-size: 16px;
            padding: 0 14px;
            margin-bottom: 8px;
          }

          .list-container {
            padding: 14px 10px;
            margin-bottom: 18px;
          }

          .person-row {
            padding-left: 6px;
            gap: 10px;
            margin-bottom: 10px;
          }

          .avatar,
          .circle-avatar {
            width: 36px;
            height: 36px;
          }

          .circle-avatar {
            font-size: 15px;
          }

          .person-name {
            font-size: 13px;
            line-height: 1.4;
          }

          .back-btn {
            font-size: 13px;
            margin-bottom: 14px;
          }
        }

        /* Extra Small Mobile (max-width: 360px) */
        @media (max-width: 360px) {
          div[style*="padding: 40px"] {
            padding: 16px 8px !important;
          }

          .container {
            padding: 0 4px;
          }

          .section-header {
            height: 48px;
            font-size: 15px;
            padding: 0 12px;
            margin-bottom: 8px;
          }

          .list-container {
            padding: 12px 8px;
            margin-bottom: 16px;
          }

          .person-row {
            padding-left: 4px;
            gap: 10px;
            margin-bottom: 10px;
          }

          .avatar,
          .circle-avatar {
            width: 34px;
            height: 34px;
          }

          .circle-avatar {
            font-size: 14px;
          }

          .person-name {
            font-size: 12px;
          }

          .back-btn {
            font-size: 12px;
            margin-bottom: 12px;
          }
        }
      `}</style>

      <div className="container">
        {/* Instructors Section */}
        <div className="section-header">Instructors</div>
        <div className="list-container instructors-container">
          {peopleData.instructors.map((inst) => (
            <div key={inst.id} className="person-row">
              {inst.avatar ? (
                <img src={inst.avatar} alt={inst.name} className="avatar" />
              ) : (
                <div className="circle-avatar" aria-label={`${inst.name} avatar`}>
                  {inst.name.charAt(0)}
                </div>
              )}
              <span className="person-name">{inst.name}</span>
            </div>
          ))}
        </div>

        {/* Students Section */}
        <div className="section-header">Students</div>
        <div className="list-container">
          {peopleData.students.map((std) => (
            <div key={std.id} className="person-row">
              {std.avatar ? (
                <img src={std.avatar} alt={std.name} className="avatar" />
              ) : (
                <div className="circle-avatar" aria-label={`${std.name} avatar`}>
                  {std.name.charAt(0)}
                </div>
              )}
              <span className="person-name">{std.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowPeopleView;
