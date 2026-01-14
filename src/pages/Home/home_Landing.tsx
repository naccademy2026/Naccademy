// src/pages/Home/Home.tsx
import React, { useState } from "react";
//import HeroImage from "../../assets/images/image_HomeCarousel.svg";
import InterestsDialogue from "../../components/common/home_InterstsDialogue";
import PlacementImage from "../../assets/images/home_image_Placement.svg";
import HeroCarousel from "../../components/home/hero_carousel";
import CourseCarousel from "../../components/home/CourseCarousel";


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

  const otherFieldCourses = [
    { id: "c1", title: "Cybersecurity and Security Testing", badge: "STARTING SOON", imgSrc: "/images/course_cyber.jpg", rating: "4.0" },
    { id: "c2", title: "Professional Starter Development: Java Full Stack", badge: "STARTING SOON", imgSrc: "/images/course_java.jpg", rating: "4.0" },
    { id: "c3", title: "Professional Starter Development: Django with Python", badge: "STARTING SOON", imgSrc: "/images/course_django.jpg", rating: "4.0" },
    { id: "c4", title: "Cloud Computing & DevOps", badge: "STARTING SOON", imgSrc: "/images/course_cloud.jpg", rating: "4.0" },
    { id: "c5", title: "Data Science & Analytics", badge: "STARTING SOON", imgSrc: "/images/course_datasci.jpg", rating: "4.0" },
    { id: "c6", title: "Professional Advanced: Automation with Java", badge: "STARTING SOON", imgSrc: "/images/course_automation.jpg", rating: "4.0" }
  ];

  return (
    <>
      <InterestsDialogue
        isOpen={showInterestsDialogue}
        onClose={handleCloseDialogue}
      />
      <div className="bg-[#F7F7F7] min-h-screen p-2">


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
      <section className="py-2 sm:py-4 md:py-6 lg:py-8 px-[5px]">
        <div className="mx-auto w-full max-w-7xl">
          <HeroCarousel />
        </div>
      </section>

      {/* Enhance your skills today section */}
      <section className="py-2 sm:py-4 md:py-6 lg:py-8 px-[5px]">
        <div className="mx-auto w-full max-w-[1072px] bg-white rounded-[8px] border border-[#E1E1E1] p-6 h-auto lg:h-[503px] gap-3">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-gray-900" style={{ fontFamily: "Mada, sans-serif", fontWeight: 600, fontSize: "24px", lineHeight: "100%", letterSpacing: "0%", fontStyle: "normal" }}>Enhance your skills today!</h2>
            <button className="text-[#031D4F] font-semibold hover:underline">Explore more →</button>
          </div>

          <div className="mt-2">
            {/* Carousel inside container */}
            <CourseCarousel />
          </div>
        </div>
      </section>

      {/* Courses we offer in other fields */}
      <section className="py-2 sm:py-4 md:py-6 lg:py-8 px-[5px]">
        <div className="mx-auto w-full max-w-[1072px] bg-white rounded-[8px] border border-[#E1E1E1] p-6 h-auto lg:h-[503px] gap-3">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-gray-900" style={{ fontFamily: "Mada, sans-serif", fontWeight: 600, fontSize: "24px", lineHeight: "100%", letterSpacing: "0%", fontStyle: "normal" }}>
              Courses we offer in other fields
            </h2>
            <button className="text-[#031D4F] font-semibold hover:underline">Explore more →</button>
          </div>

          <div className="mt-2">
            <CourseCarousel courses={otherFieldCourses} />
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
      <section className="py-2 sm:py-4 md:py-6 lg:py-8 px-[5px]">
        <div className="mx-auto w-full max-w-[1072px] bg-white rounded-[8px] border border-[#E1E1E1] p-6 gap-2 h-[300px] flex items-center">
          <div className="w-full">
            <h2 className="text-gray-900 mb-4" style={{ fontFamily: "Mada, sans-serif", fontWeight: 600, fontSize: "24px", lineHeight: "100%", letterSpacing: "0%", fontStyle: "normal" }}>Placements</h2>
            <div className="text-white rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center md:items-start gap-4 h-[200px] relative overflow-hidden" style={{ background: "linear-gradient(101.2deg, #031D4F 0.38%, #1F396C 31.19%, #213C6F 58.68%, #031D4F 97.47%)" }}>
              <div className="flex-1 min-w-0 max-w-xl text-center md:text-left space-y-3">
                <h3 className="mb-1 md:mb-2" style={{ fontFamily: "Mada, sans-serif", fontWeight: 600, fontSize: "20px", lineHeight: "32px", letterSpacing: "0%", fontStyle: "normal" }}>Your Skills Deserve the Right Opportunity</h3>
                <p className="mb-3 md:mb-4 text-gray-200" style={{ fontFamily: "Mada, sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "24px", letterSpacing: "0%", fontStyle: "normal" }}>
                  We don't just train you — we guide you till you get placed. Our dedicated placement team connects you with top companies.
                </p>
                <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#0A2463] transition-all duration-300 inline-flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
                  Enroll Now
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="flex-shrink-0 mx-auto md:ml-auto flex items-center justify-center md:absolute md:top-30 md:-translate-y-1/2 md:right-[50px]">
                <img 
                  src={PlacementImage} 
                  alt="Student success" 
                  style={{ width: '205px', height: '202px', objectFit: 'cover', opacity: 1, transform: 'none' }}
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
};

export default Home;