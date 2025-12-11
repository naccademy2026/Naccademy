import React, { useState } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import nqaLogo from "../../assets/images/NQALogo_png.png";
import ProfileCoursesViewAll from "./profile_CoursesViewAll";
import InterestsDialogue from "../../components/common/home_InterstsDialogue";

interface StatCardProps {
  icon: string;
  iconAlt: string;
  count: number | string;
  label: string;
  bgColor: "blue" | "purple" | "green";
}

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

const StatCard: React.FC<StatCardProps> = ({ icon, iconAlt, count, label, bgColor }) => {
  const bgColorClasses = {
    blue: "bg-[#141A78]",
    purple: "bg-[#490048]",
    green: "bg-[#004519]",
  };

  return (
    
    <div className={`${bgColorClasses[bgColor]} rounded-lg p-6 flex flex-col items-center justify-center min-h-[162px] relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-20">
        
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path d="M0,100 Q50,80 100,100 T200,100 L200,200 L0,200 Z" fill="currentColor" opacity="0.3" />
        </svg>
      </div>

      <div className="absolute top-4 right-4 bg-white rounded-full p-2 z-10">
        <img src={icon} alt={iconAlt} className="w-5 h-5" />
      </div>

      <div className="relative z-10 text-center">
        <div className="text-white text-5xl font-bold mb-2">{count}</div>
        <div className="text-white text-sm font-medium">{label}</div>
      </div>
    </div>
  );
};

const ProfileLanding: React.FC = () => {
  const navigate = useNavigate();
  const [isInterestsOpen, setIsInterestsOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [selectedCourseId, setSelectedCourseId] = React.useState<number | null>(null);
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

  const handleDownloadPDF = () => {};

  return (
<div className="bg-[#F7F7F7] w-full min-h-screen py-6 px-10 pr-16">
  <div className="w-full flex flex-col gap-6">


      <div className="w-[900px] h-[79px] bg-white px-6 py-4 border border-[#E1E1E1] rounded-lg mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Nacademy Profile</h1>
        <button
          className="text-blue-600 underline text-sm"
          onClick={() => setIsInterestsOpen(true)}
        >
          Edit Interests
        </button>
      </div>

      <div className="w-[900px] bg-white p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-6 mb-6">
        <h2 className="text-black text-xl font-bold">Courses</h2>

        <div className="w-full p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-6 bg-white mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-black text-xl font-bold">Courses Summary</h3>
            <button className="text-black text-base border-b border-black">View Analytics</button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/55f0b428-e8aa-4cac-8177-9a88694253af" iconAlt="Assignments" count={40} label="Total Assignments" bgColor="blue" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/00cbae84-57cb-4d62-84f6-fa9b04ca40a4" iconAlt="Pending" count={3} label="Pending Assignments" bgColor="purple" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/06892a3f-1555-4f6d-8f5f-7ddf1a7d0db8" iconAlt="Interviews" count={42} label="Total Mock Interview" bgColor="green" />
          </div>
        </div>

        <div className="w-full p-6 rounded-lg border border-[#E1E1E1] flex flex-col gap-4 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-black text-xl font-bold">Course Information</h3>
            <button
              className="text-black text-base border-b border-black"
              onClick={() => navigate("/profile/courses")}
            >
              View all
            </button>
          </div>

          <div className="space-y-4">
            {/* Course 1 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Java Full Stack
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#FAFFD9] py-1 px-3 rounded-lg">
                  <span className="text-[#787E04] text-sm">Ongoing</span>
                </div>
              </div>
              <button className="text-black text-base border-b border-black whitespace-nowrap">
                View receipt
              </button>
            </div>

            {/* Course 2 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Playwright
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#FAFFD9] py-1 px-3 rounded-lg">
                  <span className="text-[#787E04] text-sm">Ongoing</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-[#031D4F] text-white text-sm py-1 px-3 rounded-lg whitespace-nowrap">
                  Pay fees
                </button>
                <button className="text-black text-base border-b border-black whitespace-nowrap">
                  View receipt
                </button>
              </div>
            </div>

            {/* Course 3 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <span className="text-black text-base w-[250px]">
                  Professional Starter Development: Mern Stack
                </span>
                <span className="text-black text-sm whitespace-nowrap">2 Feb 2024</span>
                <div className="bg-[#D5FFE3] py-1 px-3 rounded-lg">
                  <span className="text-[#007B29] text-sm">Completed</span>
                </div>
              </div>
              <button className="text-black text-base border-b border-black whitespace-nowrap">
                View receipt
              </button>
            </div>
            <button className="text-black text-base border-b border-black" onClick={() => navigate("/profile/courses")}>View all</button>
          </div>

          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <span className="text-black text-base w-[250px]">{course.title}</span>
                  <span className="text-black text-sm whitespace-nowrap">{course.date}</span>
                </div>

                {course.hasPayFees ? (
                  <div className="flex items-center gap-3">
                    <button className="bg-[#031D4F] text-white text-sm py-1 px-3 rounded-lg whitespace-nowrap">Pay fees</button>
                    <button type="button" onClick={() => handleViewReceipt(course.id)} className="text-gray-900 text-base underline">View receipt</button>
                  </div>
                ) : (
                  <button type="button" onClick={() => handleViewReceipt(course.id)} className="text-gray-900 text-base underline">View receipt</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-[#E1E1E1] w-[900px] flex flex-col gap-6 mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-black text-xl font-bold">Placements</h2>
          <button className="text-black text-base border-b border-black">View Analytics</button>
        </div>

        <div className="w-full p-6 flex flex-col gap-6 bg-white rounded-lg border border-[#E1E1E1]">
          <h3 className="text-black text-xl font-bold">Jobs</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/88f66bc6-835c-4180-be03-cdf4c2ad8122" iconAlt="Applied" count={12} label="Applied" bgColor="blue" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fb2fab94-1551-4a8c-9bbc-8f2b128bd5fd" iconAlt="Rejected" count={6} label="Rejected" bgColor="purple" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8f57f7b1-8211-4625-8bce-d7816c6be04a" iconAlt="Offered" count={1} label="Offered" bgColor="green" />
          </div>
        </div>

        <div className="w-full p-6 flex flex-col gap-4 bg-white rounded-lg border border-[#E1E1E1]">
          <h3 className="text-black text-xl font-bold">Interviews</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/88f66bc6-835c-4180-be03-cdf4c2ad8122" iconAlt="Scheduled" count={12} label="Scheduled" bgColor="blue" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fb2fab94-1551-4a8c-9bbc-8f2b128bd5fd" iconAlt="Attended" count={6} label="Attended" bgColor="purple" />
            <StatCard icon="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8f57f7b1-8211-4625-8bce-d7816c6be04a" iconAlt="Missed" count={1} label="Missed" bgColor="green" />
          </div>
        </div>

        <div className="w-full flex justify-between gap-[10px] mt-4">
          <div className="w-[324.5px] h-[101px] p-5 flex flex-col justify-between rounded-lg border border-[#E1E1E1]">
            <h4 className="text-black text-base font-semibold">Placement Details</h4>
            <button className="text-black text-base flex items-center gap-2 border-b border-black">Edit placement details<span>→</span></button>
          </div>

          <div className="w-[324.5px] h-[93px] p-5 flex flex-col justify-between rounded-lg border border-[#E1E1E1]">
            <h4 className="text-black text-base font-semibold">Bowizzy Link</h4>
            <div className="flex items-center justify-between">
              <span className="text-black text-base">Aleena_resume.com</span>
              <button className="bg-[#031D4F] text-white p-2 rounded-lg">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M11 2H14V5M14 2L8 8M6 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <InterestsDialogue
        isOpen={isInterestsOpen}
        onClose={() => setIsInterestsOpen(false)}
      />
      {isReceiptOpen && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl relative" style={{ maxHeight: "90vh", overflowY: "auto" }}>
            <button type="button" onClick={() => setIsReceiptOpen(false)} className="absolute top-8 right-8 text-gray-500 hover:text-gray-700 text-2xl z-10">✕</button>

            <div className="p-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-medium text-[24px] leading-[24px] text-gray-900">Receipt</h2>
                <img src={nqaLogo} alt="Company Logo" style={{ width: "170.58px", height: "31px" }} className="object-contain" />
              </div>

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

              <div className="mb-8">
                <p className="text-base text-gray-900"><span className="font-semibold">Bill To:</span> Aleena Jose</p>
              </div>

              <div className="mb-8 overflow-x-auto">
                <table className="w-full text-base">
                  <thead>
                    <tr>
                      <th className="text-left py-3 pr-4 font-semibold text-gray-900 whitespace-nowrap">Course Name</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Total Amt</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Paid Amt</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-900 whitespace-nowrap">Pending Amt</th>
                      <th className="text-right py-3 pl-4 font-semibold text-gray-900 whitespace-nowrap">Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-4 pr-4 text-gray-900 whitespace-nowrap">Professional Advanced: Software Testing</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">1000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">4000</td>
                      <td className="py-4 pl-4 text-right text-gray-900 whitespace-nowrap">4 April 2025</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 text-gray-900 whitespace-nowrap">Professional Advanced: Playwright</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">0</td>
                      <td className="py-4 px-4 text-center text-gray-900 whitespace-nowrap">5000</td>
                      <td className="py-4 pl-4 text-right text-gray-900 whitespace-nowrap">4 April 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-8">
                <p className="text-base text-gray-900"><span className="font-semibold">Mode of Payment:</span> UPI & Cash</p>
              </div>

              <div className="flex justify-center mb-4">
                <button type="button" onClick={handleDownloadPDF} className="px-6 py-2 rounded-[8px] text-white text-base font-medium" style={{ backgroundColor: "#031D4F" }}>
                  Download Receipt
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  </div>
  );
};

export default ProfileLanding;