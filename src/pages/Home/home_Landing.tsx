// src/pages/Home/Home.tsx
import React, { useState } from "react";
//import HeroImage from "../../assets/images/image_HomeCarousel.svg";
import InterestsDialogue from "../../components/common/home_InterstsDialogue";
import PlacementImage from "../../assets/images/home_image_Placement.svg";
import HeroCarousel from "../../components/home/hero_carousel";


const Home: React.FC = () => {
  const [showInterestsDialogue, setShowInterestsDialogue] = useState(true);

  // useEffect(() => {
  //   // Check if user has already completed interests dialogue
  //   const hasCompletedInterests = localStorage.getItem("interestsCompleted");
  //   if (hasCompletedInterests) {
  //     setShowInterestsDialogue(false);
  //   }
  // }, []);

  const handleCloseDialogue = () => {
    setShowInterestsDialogue(false);
    // localStorage.setItem("interestsCompleted", "true");
  };

  return (
    <>
      <InterestsDialogue
        isOpen={showInterestsDialogue}
        onClose={handleCloseDialogue}
      />
      <div className="w-full min-h-screen px-4 md:px-12 lg:px-20 pt-3">

      {/* Hero Section
      <section className="relative w-full h-[500px] bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center overflow-hidden rounded-lg">
        <img src={HeroImage} alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-50 rounded-lg" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to nAcademy
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">
            Transform your career with industry-leading courses
          </p>
          <button className="bg-[#031D4F] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#042a6b] transition-all duration-300 shadow-lg hover:shadow-xl">
            Explore Courses
          </button>
        </div>
      </section> */}
      <section className="py-6 sm:py-8 md:py-12 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-4">
          <HeroCarousel />
        </div>
      </section>

      {/* Ongoing Batches Section */}
      <section className="py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 items-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 text-center md:text-left">Enhance your skills today!</h2>
          <button className="text-[#031D4F] font-semibold hover:underline mt-3 md:mt-0">
            Explore more →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Course Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 relative">
              <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                ONLINE
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">JAVA</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code</p>
              <p className="text-sm text-gray-500 mb-6">00:00 AM/PM</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Enroll Now
              </button>
            </div>
          </div>

          {/* Course Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 relative">
              <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                OFFLINE
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Professional Starter: Software Testing (Python)</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code</p>
              <p className="text-sm text-gray-500 mb-6">00:00 AM/PM</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Enroll Now
              </button>
            </div>
          </div>

          {/* Course Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 relative">
              <div className="absolute top-4 left-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                ONLINE
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Professional Starter: Test Automation (Selenium)</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code</p>
              <p className="text-sm text-gray-500 mb-6">00:00 AM/PM</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Batches Section */}
      <section className="py-16 bg-gray-50 -mx-4 md:-mx-12 lg:-mx-20 px-4 md:px-12 lg:px-20 rounded-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 items-center">
          <h2 className="text-3xl font-bold text-gray-900 text-center md:text-left">Courses we offer in other fields</h2>
          <button className="text-[#031D4F] font-semibold hover:underline mt-3 md:mt-0">
            Explore more →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Upcoming Course Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-orange-400 to-orange-600 relative">
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                STARTING SOON
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Full Stack Development</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code: FS-2024-01</p>
              <p className="text-sm text-gray-500 mb-6">Starts: January 15, 2025</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Register Now
              </button>
            </div>
          </div>

          {/* Upcoming Course Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-pink-400 to-pink-600 relative">
              <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                STARTING SOON
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Data Science & Analytics</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code: DS-2024-02</p>
              <p className="text-sm text-gray-500 mb-6">Starts: January 20, 2025</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Register Now
              </button>
            </div>
          </div>

          {/* Upcoming Course Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-teal-400 to-teal-600 relative">
              <div className="absolute top-4 left-4 bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                STARTING SOON
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cloud Computing & DevOps</h3>
              <p className="text-sm text-gray-600 mb-4">Batch Code: CC-2024-03</p>
              <p className="text-sm text-gray-500 mb-6">Starts: January 25, 2025</p>
              <button className="w-full bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors">
                Register Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="p-6">
            <h3 className="text-4xl font-bold text-[#031D4F] mb-2">5000+</h3>
            <p className="text-gray-600 font-medium">Students Enrolled</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl font-bold text-[#031D4F] mb-2">50+</h3>
            <p className="text-gray-600 font-medium">Expert Instructors</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl font-bold text-[#031D4F] mb-2">100+</h3>
            <p className="text-gray-600 font-medium">Courses Available</p>
          </div>
          <div className="p-6">
            <h3 className="text-4xl font-bold text-[#031D4F] mb-2">95%</h3>
            <p className="text-gray-600 font-medium">Placement Rate</p>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="bg-white py-16 -mx-4 md:-mx-12 lg:-mx-20 px-4 md:px-12 lg:px-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">Placements</h2>
        <div className="bg-[#0A2463] text-white rounded-2xl p-6 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
          <div className="flex-1 min-w-0 max-w-xl text-center md:text-left space-y-4">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">Your Skills Deserve the Right Opportunity</h3>
            <p className="text-base md:text-lg lg:text-xl mb-4 md:mb-6 text-gray-200">
              We don't just train you — we guide you till you get placed. Our dedicated placement team connects you with top companies.
            </p>
            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#0A2463] transition-all duration-300 inline-flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
              Enroll Now
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <img 
              src={PlacementImage} 
              alt="Student success" 
              className="w-36 sm:w-48 md:w-80 h-36 sm:h-48 md:h-80 object-cover rounded-xl"
            />
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default Home;