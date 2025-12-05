import React, { useState } from "react";
import Card from "../../components/common/Card";
import heroImg from "../../assets/images/image_HomeCarousel.svg"; // adjust relative path if needed

interface Course {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviews: number;
}

const EnroledExplore: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  // My Classrooms Courses
  const myClassrooms: Course[] = [
    {
      id: "1",
      title: "Professional Starter: Software Testing | Live",
      image: "/api/placeholder/300/200",
      rating: 4.0,
      reviews: 1200,
    },
    {
      id: "2",
      title: "Professional Beginner: Java & Microservices | Live",
      image: "/api/placeholder/300/200",
      rating: 4.4,
      reviews: 980,
    },
    {
      id: "3",
      title: "AWS: Data Advanced: Machine Learning with ML",
      image: "/api/placeholder/300/200",
      rating: 4.2,
      reviews: 745,
    },
  ];

  // Placements Courses
  const placementsCourses: Course[] = [
    {
      id: "4",
      title: "MFIN: Financial Fundamentals",
      image: "/api/placeholder/300/200",
      rating: 4.3,
      reviews: 890,
    },
    {
      id: "5",
      title: "MFIN: Corporate Finance",
      image: "/api/placeholder/300/200",
      rating: 4.5,
      reviews: 1050,
    },
    {
      id: "6",
      title: "MFIN: Investment Strategy",
      image: "/api/placeholder/300/200",
      rating: 4.2,
      reviews: 720,
    },
  ];

  // Enhance your skills Courses
  const enhanceSkillsCourses: Course[] = [
    {
      id: "7",
      title: "Cybersecurity and Cloud Security",
      image: "/api/placeholder/300/200",
      rating: 4.6,
      reviews: 1150,
    },
    {
      id: "8",
      title: "Advanced System Design Patterns",
      image: "/api/placeholder/300/200",
      rating: 4.4,
      reviews: 980,
    },
    {
      id: "9",
      title: "Full Stack Web Development",
      image: "/api/placeholder/300/200",
      rating: 4.7,
      reviews: 1320,
    },
    {
      id: "10",
      title: "Mobile App Development",
      image: "/api/placeholder/300/200",
      rating: 4.3,
      reviews: 850,
    },
  ];

  const handleEnroll = (courseTitle: string) => {
    console.log(`Enrolled in ${courseTitle}`);
  };

  const handleViewAll = (section: string) => {
    console.log(`View all ${section}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Hero Section */}
      <div className="relative w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden mt-8">
            <img src={heroImg} alt="Hero" className="w-full h-56 md:h-72 lg:h-64 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20 flex items-center justify-between px-6">
              <div className="text-white">
                <h1 className="text-2xl md:text-4xl font-bold">My Classrooms</h1>
                <p className="text-sm md:text-base text-gray-200 mt-1">Continue your learning journey</p>
              </div>

              {/* carousel dots on right like design */}
              <div className="hidden sm:flex gap-2 items-center">
                {[1, 2, 3].map((d) => (
                  <div
                    key={d}
                    className={`w-3 h-3 rounded-full ${d === 1 ? "bg-white" : "bg-white/50"} opacity-90`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8">
        {/* My Classrooms Section */}
        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">My Classrooms</h2>
              <p className="text-sm text-gray-500 mt-1">Courses you are currently enrolled in</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => handleViewAll("My Classrooms")}
                className="text-blue-900 font-semibold hover:text-blue-800 transition-colors text-sm"
              >
                View All →
              </button>
            </div>
          </div>

          {/* Classrooms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myClassrooms.map((course) => (
              <Card
                key={course.id}
                image={course.image}
                title={course.title}
                rating={course.rating}
                reviews={course.reviews}
                buttonText="Continue"
                onButtonClick={() => handleEnroll(course.title)}
              />
            ))}
          </div>
        </section>

        <div className="h-px bg-gray-200 my-10" />

        {/* Placements Section */}
        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Placements</h2>
              <p className="text-sm text-gray-500 mt-1">Companies / opportunities</p>
            </div>

            <div>
              <button
                onClick={() => handleViewAll("Placements")}
                className="text-blue-900 font-semibold hover:text-blue-800 transition-colors text-sm"
              >
                View All →
              </button>
            </div>
          </div>

          {/* Placements Grid — show small cards using the same Card component but with a compact layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {placementsCourses.map((course) => (
              <Card
                key={course.id}
                image={course.image}
                title={course.title}
                rating={course.rating}
                reviews={course.reviews}
                buttonText="Enroll Now"
                onButtonClick={() => handleEnroll(course.title)}
              />
            ))}
          </div>
        </section>

        <div className="h-px bg-gray-200 my-10" />

        {/* Enhance your skills Section */}
        <section className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Enhance your skills today!</h2>
              <p className="text-sm text-gray-500 mt-1">Short courses to boost your profile</p>
            </div>

            <div>
              <button
                onClick={() => handleViewAll("Enhance skills")}
                className="text-blue-900 font-semibold hover:text-blue-800 transition-colors text-sm"
              >
                View All →
              </button>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {enhanceSkillsCourses.map((course) => (
              <Card
                key={course.id}
                image={course.image}
                title={course.title}
                rating={course.rating}
                reviews={course.reviews}
                buttonText="Enroll Now"
                onButtonClick={() => handleEnroll(course.title)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default EnroledExplore;
