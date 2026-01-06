import React, { useState } from "react";
import bannerImage from "../../../assets/images/image_testinginstructor.svg";
import searchIcon from "../../../assets/icons/state_Search.svg";

/* ACTION ICONS */
import plusIcon from "../../../assets/icons/state_Plusicon.svg";
import filterIcon from "../../../assets/icons/state_Filter.svg";
import deleteAllIcon from "../../../assets/icons/state_Deleteicon.svg";

/* TABLE ACTION ICONS */
import editIcon from "../../../assets/icons/state_edit.svg";
import deleteIcon from "../../../assets/icons/state_Deleteicon.svg";

interface Student {
  id: number;
  name: string;
  email: string;
  total: number;
  attended: number;
}

const CourseAttendanceDetail: React.FC = () => {
  /* ---------------- STATE ---------------- */
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Anil", email: "anil@gmail.com", total: 45, attended: 40 },
  ]);

  const [search, setSearch] = useState("");
  const [showLowAttendance, setShowLowAttendance] = useState(false);

  /* ---------------- HANDLERS ---------------- */
  const handleAddStudent = () => {
    const name = prompt("Enter student name");
    const email = prompt("Enter email");
    if (!name || !email) return;

    setStudents([
      ...students,
      { id: Date.now(), name, email, total: 40, attended: 30 },
    ]);
  };

  const handleDeleteAll = () => {
    if (window.confirm("Delete all students?")) {
      setStudents([]);
    }
  };

  const handleEdit = (id: number) => {
    const updatedName = prompt("Enter new name");
    if (!updatedName) return;

    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, name: updatedName } : s
      )
    );
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  /* ---------------- FILTER ---------------- */
  const filteredStudents = students
    .filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((s) =>
      showLowAttendance
        ? (s.attended / s.total) * 100 < 75
        : true
    );

  return (
    <div className="w-full min-h-screen bg-[#f9fafb] flex justify-center p-[30px_20px] font-['Mada']">
      <div className="w-full max-w-[1150px] flex flex-col gap-5">

        {/* ================= BANNER ================= */}
        <div className="relative bg-white border border-[#e5e7eb] rounded-[12px] overflow-hidden">
          <img
            src={bannerImage}
            className="w-full h-[200px] object-cover"
          />

          <div className="absolute inset-0 px-8 py-6 flex justify-between text-white">
            <div>
              <span className="text-sm font-semibold">JAVA</span>
              <p className="text-xs">Batch Name</p>
              <p className="text-xs">Batch Code</p>
            </div>

            <h2 className="text-[34px] font-bold">TESTING</h2>

            <div className="text-right">
              <p className="text-xs">Status</p>
              <div className="flex gap-1 justify-end mt-1">
                <div className="w-5 h-5 rounded-full bg-green-400" />
                <div className="w-5 h-5 rounded-full bg-green-400" />
                <div className="w-5 h-5 rounded-full bg-green-400" />
              </div>
              <p className="text-xs mt-2">
                Session Date : dd/mm/yyyy
              </p>
            </div>
          </div>
        </div>

        {/* ================= SEARCH + ACTIONS ================= */}
        <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-6 py-4 flex justify-between items-center">
          {/* SEARCH */}
          <div className="relative w-[260px]">
            <img
              src={searchIcon}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-[16px]"
            />
            <input
              type="text"
              placeholder="Search student"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-[36px] pl-10 border border-[#e5e7eb] rounded-[8px] bg-[#f3f4f6] text-sm outline-none"
            />
          </div>

          {/* ACTION ICONS */}
          <div className="flex gap-6 items-center">
            <img
              src={filterIcon}
              title="Filter low attendance"
              onClick={() =>
                setShowLowAttendance(!showLowAttendance)
              }
              className="w-[16px] cursor-pointer"
            />

            <img
              src={plusIcon}
              title="Add student"
              onClick={handleAddStudent}
              className="w-[16px] cursor-pointer"
            />

            <img
              src={deleteAllIcon}
              title="Delete all"
              onClick={handleDeleteAll}
              className="w-[16px] cursor-pointer"
            />
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <div className="bg-white border border-[#e5e7eb] rounded-[12px] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#f3f4f6] text-[#111]">
              <tr>
                {[
                  "Sl no.",
                  "Student Name",
                  "Mail ID",
                  "Total",
                  "Attended",
                  "Not Attended",
                  "Percentage",
                  "Action",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-medium"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((s, i) => (
                <tr
                  key={s.id}
                  className="border-t border-[#e5e7eb]"
                >
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{s.name}</td>
                  <td className="px-4 py-3">{s.email}</td>
                  <td className="px-4 py-3">{s.total}</td>
                  <td className="px-4 py-3">{s.attended}</td>
                  <td className="px-4 py-3">
                    {s.total - s.attended}
                  </td>
                  <td className="px-4 py-3">
                    {Math.round((s.attended / s.total) * 100)}%
                  </td>

                  {/* ACTION ICONS */}
                  <td className="px-4 py-3">
                    <div className="flex gap-3 items-center">
                      <button
                        onClick={() => handleEdit(s.id)}
                        className="p-1 rounded hover:bg-[#f3f4f6]"
                        title="Edit"
                      >
                        <img
                          src={editIcon}
                          alt="Edit"
                          className="w-[16px] h-[16px]"
                        />
                      </button>

                      <button
                        onClick={() => handleDelete(s.id)}
                        className="p-1 rounded hover:bg-[#f3f4f6]"
                        title="Delete"
                      >
                        <img
                          src={deleteIcon}
                          alt="Delete"
                          className="w-[16px] h-[16px]"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-6 text-[#6b7280]"
                  >
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
export default CourseAttendanceDetail;
