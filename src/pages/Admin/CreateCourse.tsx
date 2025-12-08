// CreateCourse.tsx
import React, { useState } from 'react';
import image_BookRack from '../../assets/images/image_BookRack.svg';

const CreateCourse = () => {
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    courseCode: '',
    course: '',
    createdDate: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateCourse = () => {
    // Add your API call or form submission logic here
    console.log('Course created:', formData);
    setShowForm(false);
    setShowSuccess(true);
    
    // Auto-close success modal after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ courseCode: '', course: '', createdDate: '' });
    }, 3000);
  };

  // Success Overlay Modal
  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md w-full mx-4">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Success Message */}
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Course Created Successfully!</h2>
          <p className="text-gray-600 mb-2">
            <span className="font-semibold">{formData.course}</span>
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Course Code: <span className="font-semibold">{formData.courseCode}</span>
          </p>

          {/* Loading Indicator */}
          <div className="flex justify-center gap-1 mb-6">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse delay-200"></div>
          </div>

          <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <div className="bg-gray-50 min-h-screen p-8">
        <div style={{ marginLeft: '20px' }}>
          <div className="bg-white rounded-lg shadow-sm p-12" style={{ width: '762px', height: '749px' }}>
            <h1 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Create Course</h1>
            
            <div className="space-y-6">
              {/* Course Code Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Course Code</label>
                <input
                  type="text"
                  name="courseCode"
                  value={formData.courseCode}
                  onChange={handleInputChange}
                  placeholder="Enter course code"
                  className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]"
                />
              </div>

              {/* Course Name Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                <input
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  placeholder="Enter course name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]"
                />
              </div>

              {/* Created Date Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Created Date</label>
                <input
                  type="date"
                  name="createdDate"
                  value={formData.createdDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A]"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={handleCreateCourse}
                  className="bg-[#1E3A8A] hover:bg-[#1e40af] text-white font-medium px-8 py-3 rounded-full transition-colors duration-200 shadow-md"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-8 py-3 rounded-full transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div style={{ marginLeft: '20px' }}>
        <div className="bg-white rounded-lg shadow-sm p-12" style={{ width: '762px', height: '749px' }}>
          {/* Empty State Illustration */}
          <h1 className="text-2xl font-semibold text-gray-800 mb-8">My Courses</h1>
          <div className="mb-8 w-full flex justify-center">
            <img src={image_BookRack} alt="Bookshelf Illustration" width={400} height={300} />
          </div>
          
          {/* Create Course Button in the center */}
          <div className="flex justify-center">
            <button
                onClick={() => setShowForm(true)}
                className="bg-[#1E3A8A] hover:bg-[#1e40af] text-white font-medium px-8 py-3 rounded-full transition-colors duration-200 shadow-md"
            >
                Create Course
            </button>
            </div>

        </div>
      </div>
    </div>
  );
};

export default CreateCourse;