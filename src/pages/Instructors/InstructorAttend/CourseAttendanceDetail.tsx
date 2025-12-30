import React, { useState } from "react";
//import { useParams } from "react-router-dom";
import bannerImage from "../../../assets/images/image_testinginstructor.svg";

const CourseAttendanceDetail: React.FC = () => {
 // const { courseCode } = useParams();
  const students = [
    { id: 1, name: "John Doe", email: "john@gmail.com", total: 20, attended: 18 },
    { id: 2, name: "Emma Watson", email: "emma@gmail.com", total: 20, attended: 16 },
    { id: 3, name: "Alex Carter", email: "alex@gmail.com", total: 20, attended: 19 },
  ];

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((s) => 
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "25px" }}>

      {/* === IMAGE BANNER ONLY === */}
      <img
        src={bannerImage}
        alt="Course Banner"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "18px",
          marginBottom: "20px",
        }}
      />

      {/* === SEARCH + ACTION SECTION === */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "white",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Search student"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "250px",
            padding: "8px 12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <div style={{ display: "flex", gap: "18px", fontSize: "18px" }}>
          <span>📋</span>
          <span>📊</span>
          <span>➕</span>
          <span>🖨</span>
          <span>🗑</span>
        </div>
      </div>

      {/* === TABLE === */}
      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f4f4f4", textAlign: "left" }}>
            <th style={{ padding: "12px" }}>Sl no.</th>
            <th style={{ padding: "12px" }}>Student Name</th>
            <th style={{ padding: "12px" }}>Mail ID</th>
            <th style={{ padding: "12px" }}>Total sessions</th>
            <th style={{ padding: "12px" }}>Attended</th>
            <th style={{ padding: "12px" }}>Not Attended</th>
            <th style={{ padding: "12px" }}>Percentage</th>
            <th style={{ padding: "12px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "12px" }}>{index + 1}</td>
              <td style={{ padding: "12px" }}>{s.name}</td>
              <td style={{ padding: "12px" }}>{s.email}</td>
              <td style={{ padding: "12px" }}>{s.total}</td>
              <td style={{ padding: "12px" }}>{s.attended}</td>
              <td style={{ padding: "12px" }}>{s.total - s.attended}</td>
              <td style={{ padding: "12px" }}>
                {Math.round((s.attended / s.total) * 100)}%
              </td>
              <td style={{ padding: "12px" }}>
                <button style={{ padding: "6px 12px", borderRadius: "6px" }}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};
export default CourseAttendanceDetail;