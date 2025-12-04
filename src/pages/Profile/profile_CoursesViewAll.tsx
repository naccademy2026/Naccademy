import React from "react";
import nqaLogo from "../../assets/images/NQALogo_png.png";


interface Course {
  id: number;
  title: string;
  date: string;
  status: "Ongoing" | "Completed";
  hasCertificate?: boolean;
  hasPayFees?: boolean;
}

const courses: Course[] = [
  {
    id: 1,
    title: "Professional Starter Development: Java Full Stack",
    date: "2 Feb 2024",
    status: "Ongoing",
  },
  {
    id: 2,
    title: "Professional Starter Development: Playwright",
    date: "2 Feb 2024",
    status: "Ongoing",
    hasPayFees: true,
  },
  {
    id: 3,
    title: "Professional Starter Development: Mern Stack",
    date: "2 Feb 2024",
    status: "Completed",
  },
  {
    id: 4,
    title: "Professional Starter Development: Mean Stack",
    date: "1 Jan 2024",
    status: "Completed",
    hasCertificate: true,
  },
];

export const ProfileCoursesViewAll: React.FC = () => {
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [selectedCourseId, setSelectedCourseId] = React.useState<number | null>(null);

  const handleViewReceipt = (id: number) => {
    setSelectedCourseId(id);
    setIsReceiptOpen(true);
  };

  const handleDownloadPDF = () => {
    // PDF download implementation
    console.log("Downloading receipt for course:", selectedCourseId);
    // You can integrate html2pdf or jspdf library here
    // Example: html2pdf().set(options).from(element).save('receipt.pdf');
  };

  return (
    <div
      className="bg-[#F7F7F7] w-full min-h-screen pl-[10px] py-6 flex flex-col"
      style={{
        gap: "20px",
      }}
    >
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm px-8 py-6 w-[762px]" style={{ marginBottom: "20px" }}>
        <h1 className="text-[20px] leading-[26px] font-semibold text-gray-900">
  Course Information
</h1>

      </div>

      {/* Courses List */}
      <div className="bg-white rounded-lg shadow-sm overflow-y-auto w-[762px]" style={{ }}>
        <div className="divide-y divide-gray-200">
          {courses.map((course) => (
            <div key={course.id} className="px-6 py-6">
              {/* One line */}
              <div className="flex items-center justify-between gap-6">

                <div className="flex-shrink-0" style={{ width: "240px", whiteSpace: "normal" }}>
  <h3 className="text-[16px] leading-[20px] font-normal text-gray-900 break-words">
    {course.title}
  </h3>
</div>

                <div className="flex-shrink-0" style={{ width: "90px" }}>
                  <span className="text-base text-gray-900">{course.date}</span>
                </div>

                <div className="flex-shrink-0" style={{ width: "105px" }}>
                  <span
                    className={`inline-block px-4 py-1 rounded text-sm font-medium ${
                      course.status === "Ongoing"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {course.status}
                  </span>
                </div>

                <div className="flex items-center gap-4 justify-end flex-1">
                  {course.status === "Ongoing" && course.hasPayFees && (
                    <button className="px-5 py-2 bg-blue-900 text-white text-base rounded hover:bg-blue-800 transition-colors whitespace-nowrap">
                      Pay fees
                    </button>
                  )}

                  {course.status === "Completed" && course.hasCertificate && (
                    <button className="text-gray-900 text-base underline hover:text-gray-700 transition-colors whitespace-nowrap">
                      Download Certificate
                    </button>
                  )}

                  {/* View Receipt */}
                  <button
                    type="button"
                    onClick={() => handleViewReceipt(course.id)}
                    className="text-gray-900 text-base underline hover:text-gray-700 transition-colors whitespace-nowrap"
                  >
                    View receipt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Receipt Modal */}
      {isReceiptOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl relative" style={{ maxHeight: "90vh", overflowY: "auto" }}>
            
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsReceiptOpen(false)}
              className="absolute top-8 right-8 text-gray-500 hover:text-gray-700 text-2xl z-10"
            >
              ✕
            </button>

            <div className="p-12">
              {/* Header with Title and Logo */}
              <div className="flex items-center justify-between mb-8">
  <h2 className="font-medium text-[24px] leading-[24px] text-gray-900">
    Receipt
  </h2>
  <img
              src={nqaLogo}
              alt="Company Logo"
              style={{ width: "170.58px", height: "31px" }}
                className="object-contain"
              />


              </div>

              {/* Company Address and Receipt Info */}
              <div className="flex justify-between w-full mb-8">
  {/* Left Address */}
  <div className="text-base text-gray-900 leading-relaxed">
    <p className="font-semibold">NammaQA</p>
    <p>1st Floor, #940,</p>
    <p>above Skanda Interiors, near Deepa Complex,</p>
    <p>Papreddy Palya, 2nd Stage, Naagarabhaavi,</p>
    <p>Bengaluru, Karnataka 560072.</p>
  </div>

  {/* Right Date + Receipt */}
  <div className="text-base text-gray-900 text-right">
    <p className="mb-1">
      <span className="font-semibold">Date:</span> 4 Feb 2025
    </p>
    <p>
      <span className="font-semibold">Receipt No:</span> D47715833716
    </p>
  </div>
</div>


              {/* Bill To */}
              <div className="mb-8">
                <p className="text-base text-gray-900">
                  <span className="font-semibold">Bill To:</span> Aleena Jose
                </p>
              </div>

              {/* Table */}
              <div className="mb-8 overflow-x-auto">
                <table className="w-full text-base">
                  <thead>
                    <tr >
                      <th className="text-left py-3 pr-4 font-semibold text-gray-900 whitespace-nowrap">Course Name</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Total Amt</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Paid Amt</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Pending Amt</th>
                      <th className="text-right py-3 pl-4 font-semibold text-gray-900 whitespace-nowrap">Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-4 pr-4 text-gray-900 whitespace-nowrap">
                        Professional Advanced: Software Testing
                      </td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">1000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">4000</td>
                      <td className="py-4 pl-4 text-right text-gray-900 whitespace-nowrap">4 April 2025</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 text-gray-900 whitespace-nowrap">
                        Professional Advanced: Playwright
                      </td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">0</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 pl-4 text-right text-gray-900 whitespace-nowrap">4 April 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mode of Payment */}
              <div className="mb-8">
                <p className="text-base text-gray-900">
                  <span className="font-semibold">Mode of Payment:</span> UPI & Cash
                </p>
              </div>

              {/* Download Button - Centered at Bottom */}
              <div className="flex justify-center mb-4">
                <button
  type="button"
  onClick={handleDownloadPDF}
  className="px-6 py-2 rounded-[8px] text-white text-base font-medium"
  style={{ backgroundColor: "#031D4F" }}
>
  Download Receipt
</button>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCoursesViewAll;