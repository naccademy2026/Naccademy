import React, { useState, useEffect } from "react";

// Types
interface Course {
  id: number;
  title: string;
  type: string;
  rating: number;
  students: number;
  image: string;
}

interface Classroom {
  title: string;
  image: string;
  buttonText: string;
}

interface NoCourses {
  title: string;
  cta: string;
}

interface ClassroomData {
  classroom: Classroom;
  noCourses: NoCourses;
  courses: Course[];
}

const MyClassrooms: React.FC = () => {
  const [data, setData] = useState<ClassroomData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data from JSON file
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with your backend API endpoint
      // const response = await fetch('YOUR_API_ENDPOINT/classrooms');
      
      const response = await fetch('./MyClassrooms.json');
      
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const jsonData: ClassroomData = await response.json();
      setData(jsonData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle Join Class button
  const handleJoinClass = () => {
    // TODO: Add your join class logic here
    // Call your backend API
    console.log('Join Class clicked');
    alert('Join Class - Connect to your backend API here');
  };

  // Handle course card click
  const handleCourseClick = (courseId: number) => {
    // TODO: Add your enroll logic here
    // Call your backend API
    console.log('Course clicked:', courseId);
    alert(`Enrolling in course ${courseId} - Connect to your backend API here`);
  };

  // Handle Explore More
  const handleExploreMore = () => {
    // TODO: Navigate to courses page or open modal
    console.log('Explore More clicked');
    alert('Explore More - Navigate to courses page');
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen bg-white gap-4">
        <div className="text-xl text-red-600">Error: {error}</div>
        <button 
          onClick={fetchData}
          className="bg-[#031D4F] text-white py-2 px-6 rounded-lg hover:bg-[#052a6e]"
        >
          Retry
        </button>
      </div>
    );
  }

  // No data state
  if (!data) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-white">
        <div className="text-xl text-gray-600">No data available</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start bg-white p-6">
      <div className="flex flex-col w-full max-w-[762px] gap-7">

        {/* ==================== CLASSROOM SECTION ==================== */}
        <div className="flex flex-col items-start self-stretch bg-white py-6 pr-6 gap-2 rounded-lg border border-[#E1E1E1]">
          <h2 className="text-black text-2xl font-bold ml-6">
            {data.classroom.title}
          </h2>

          <div className="flex flex-col items-center self-stretch py-5 ml-6 gap-3">
            <img
              src={data.classroom.image}
              className="w-[400px] h-80 object-contain"
              alt="Classroom"
            />

            <button
              className="bg-[#031D4F] text-white text-lg py-[15px] px-[66px] rounded-full shadow-md hover:bg-[#052a6e] active:bg-[#021a3d] transition-colors cursor-pointer"
              onClick={handleJoinClass}
            >
              {data.classroom.buttonText}
            </button>
          </div>
        </div>

        {/* ==================== COURSES SECTION ==================== */}
        <div className="flex-1 self-stretch bg-white px-6 py-6 rounded-lg border border-[#E1E1E1]">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-black text-2xl font-bold">
              {data.noCourses.title}
            </h2>
            <span 
              className="text-black text-base cursor-pointer hover:underline"
              onClick={handleExploreMore}
            >
              {data.noCourses.cta}
            </span>
          </div>

          {/* Course Cards */}
          <div className="flex items-start gap-6 overflow-x-auto pb-4">
            {data.courses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col bg-white min-w-[272px] max-w-[272px] rounded-[20px] border border-[#E1E1E1] hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => handleCourseClick(course.id)}
              >
                {/* Course Image */}
                <img
                  src={course.image}
                  className="w-full h-[185px] object-cover rounded-t-[20px]"
                  alt={course.title}
                />

                {/* Course Details */}
                <div className="p-4 flex flex-col gap-3">
                  
                  {/* Status Badge */}
                  <div>
                    <span className="inline-block bg-[#D8FFE6] py-1 px-2 rounded-lg text-[#20BC59] text-sm font-medium">
                      {course.type}
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3 className="text-[#031D4F] text-xl font-bold min-h-[60px]">
                    {course.title}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center">
                    <img
                      src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/7AS1q4JQgE/4dcbm89c_expires_30_days.png"
                      className="w-4 h-4 mr-2 object-contain"
                      alt="Star"
                    />
                    <span className="text-black text-xl font-medium">
                      {course.rating.toFixed(1)}
                    </span>
                    <span className="text-[#5E5E5E] text-base ml-2">
                      ({course.students.toLocaleString()})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MyClassrooms;