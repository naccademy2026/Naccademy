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
    hasPayFees: true,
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
    hasCertificate: true,
  },
  {
    id: 4, 
    title: "Professional Starter Development: Mean Stack",
    date: "1 Jan 2024",
    status: "Completed",
    hasCertificate: true,
  },
  {
    id: 5,
    title: "Professional Advanced: Software Testing",
    date: "15 Dec 2023",
    status: "Completed",
    hasCertificate: true,
  },
  {
    id: 6,
    title: "Professional Advanced: Playwright",
    date: "10 Nov 2023",
    status: "Completed",
    hasCertificate: true,
  },
  {
    id: 7,
    title: "Professional Advanced: DevOps",
    date: "5 Oct 2023",
    status: "Completed",
    hasCertificate: true,
  },
  {
    id: 8,
    title: "Professional Advanced: Cloud Computing",
    date: "1 Sep 2023",
    status: "Completed",
    hasCertificate: true,
  }
];

export const ProfileCoursesViewAll: React.FC = () => {
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [selectedCourseId, setSelectedCourseId] = React.useState<number | null>(null);
  const receiptRef = React.useRef<HTMLDivElement>(null);  // ⭐ add here

  const query = new URLSearchParams(window.location.search);
  const receiptId = query.get("receipt");

  React.useEffect(() => {
    if (receiptId) {
      setSelectedCourseId(Number(receiptId));
      setIsReceiptOpen(true);
    }
  }, [receiptId]);
  const handleViewReceipt = (id: number) => {
    setSelectedCourseId(id);
    setIsReceiptOpen(true);
  };

  const handleDownloadPDF = async () => {
  console.log("Download button clicked");
  if (!receiptRef.current) {
    console.log("receiptRef.current is null");
    return;
  }
  try {
    // dynamic import to avoid import/export mismatch
    const html2canvasModule = await import("html2canvas");
    const html2canvasFn =
      (html2canvasModule && (html2canvasModule.default ?? html2canvasModule)) as any;

    console.log("html2canvas resolved:", !!html2canvasFn);

    const canvas = await html2canvasFn(receiptRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    const jspdfModule = await import("jspdf");
    const jsPDFConstructor =
      (jspdfModule && (jspdfModule.jsPDF ?? jspdfModule.default ?? jspdfModule)) as any;

    console.log("jsPDF resolved:", !!jsPDFConstructor);

    const pdf = new jsPDFConstructor("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("receipt.pdf");
    console.log("PDF saved");
  } catch (err: any) {
    console.error("PDF download failed:", err);
    // show lightweight feedback while debugging
    alert("PDF download failed — check console for details");
  }
};



  return (
  <div className="bg-[#F7F7F7] w-full min-h-screen py-6">
    <div className="w-full flex flex-col gap-[20px] pl-10 pr-4">


      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm px-8 py-6 w-[900px]" style={{ marginBottom: "20px" }}>
        <h1 className="text-[20px] leading-[26px] font-semibold text-gray-900">
  Course Information
</h1>

      </div>

      {/* Courses List */}
      <div className="bg-white rounded-lg shadow-sm overflow-y-auto w-[900px]" style={{ }}>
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
      {/* Receipt Modal */}
{isReceiptOpen && (
  <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex justify-center items-center z-50 p-4">

    <div
      className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl relative z-[999]"
      style={{ maxHeight: "90vh", overflowY: "auto" }}
    >

      {/* Close Button */}
      <button
        type="button"
        onClick={() => setIsReceiptOpen(false)}
        className="absolute top-8 right-8 text-gray-500 hover:text-gray-700 text-2xl z-10"
      >
        ✕
      </button>

      <div ref={receiptRef} className="p-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-medium text-[24px] leading-[24px] text-gray-900">Receipt</h2>

          <img
            src={nqaLogo}
            alt="Company Logo"
            crossOrigin="anonymous"
            style={{ width: "170.58px", height: "31px" }}
            className="object-contain"
          />
        </div>

        {/* Address */}
        <div className="flex justify-between w-full mb-8">
          <div className="text-base text-gray-900 leading-relaxed">
            <p className="font-semibold">NammaQA</p>
            <p>1st Floor, #940,</p>
            <p>above Skanda Interiors, near Deepa Complex,</p>
            <p>Papreddy Palya, 2nd Stage, Naagarabhaavi,</p>
            <p>Bengaluru, Karnataka 560072.</p>
          </div>

          <div className="text-base text-gray-900 text-right">
            <p className="mb-1"><span className="font-semibold">Date:</span> 4 Feb 2025</p>
            <p><span className="font-semibold">Receipt No:</span> D47715833716</p>
          </div>
        </div>

        {/* Bill To */}
        <p className="text-base text-gray-900 mb-8">
          <span className="font-semibold">Bill To:</span> Aleena Jose
        </p>

        {/* Table */}
        <div className="mb-8 overflow-x-auto">
          <table className="w-full text-base">
            <thead>
              <tr>
                <th className="text-left py-3 pr-4 font-semibold text-gray-900">Course Name</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-900">Total Amt</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-900">Paid Amt</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-900">Pending Amt</th>
                <th className="text-right py-3 pl-4 font-semibold text-gray-900">Due Date</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="py-4 pr-4 text-gray-900">Professional Advanced: Software Testing</td>
                <td className="py-4 text-center">5000</td>
                <td className="py-4 text-center">1000</td>
                <td className="py-4 text-center">4000</td>
                <td className="py-4 text-right">4 April 2025</td>
              </tr>

              <tr>
                <td className="py-4 pr-4 text-gray-900">Professional Advanced: Playwright</td>
                <td className="py-4 text-center">5000</td>
                <td className="py-4 text-center">0</td>
                <td className="py-4 text-center">5000</td>
                <td className="py-4 text-right">4 April 2026</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mode of Payment */}
        <p className="text-base text-gray-900 mb-8">
          <span className="font-semibold">Mode of Payment:</span> UPI & Cash
        </p>

        {/* Download button */}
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

      </div> {/* receiptRef end */}
    </div> {/* inner modal box end */}
  </div> /* overlay end */
)} {/* condition end */}
</div>
</div>
  );
}

export default ProfileCoursesViewAll;
