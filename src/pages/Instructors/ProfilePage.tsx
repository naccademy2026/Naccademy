import { useState } from 'react';
import { Edit2, X, Check, Star, Users, FileText, CheckCircle } from 'lucide-react';
import { instructorProfileData } from '../../data/data';

// Mock data
export default function InstructProfilePage() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedData, setEditedData] = useState({
    description: instructorProfileData.description,
    subjects: instructorProfileData.subjects,
  });
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleInputChange = (field: 'description' | 'subjects', value: string) => {
    setEditedData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditMode(false);
    setShowSuccessOverlay(true);
    setTimeout(() => setShowSuccessOverlay(false), 3000);
  };

  const handleCancel = () => {
    setEditedData({
      description: instructorProfileData.description,
      subjects: instructorProfileData.subjects,
    });
    setIsEditMode(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto space-y-4 sm:space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">My nAcademy Profile</h1>
          </div>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Profile Details</h2>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-blue-900 text-blue-900" />
              <span className="text-lg sm:text-xl font-bold text-gray-900">{instructorProfileData.rating}</span>
            </div>
          </div>

          {/* Profile Content Container */}
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 md:p-8 border border-gray-200 relative">
            
            {/* Edit/Save/Cancel Buttons - Positioned at top right */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10">
              {!isEditMode ? (
                <button 
                  onClick={handleEditClick}
                  className="bg-blue-900 hover:bg-blue-800 text-white rounded-lg p-2 sm:p-2.5 shadow-lg transition-colors flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline text-sm"></span>
                </button>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={handleSave}
                    className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-3 py-2 flex items-center gap-1.5 transition-colors text-sm font-medium"
                  >
                    <Check className="w-4 h-4" />
                    <span className="hidden sm:inline">Save</span>
                  </button>
                  <button 
                    onClick={handleCancel}
                    className="bg-gray-500 hover:bg-gray-600 text-white rounded-lg px-3 py-2 flex items-center gap-1.5 transition-colors text-sm font-medium"
                  >
                    <X className="w-4 h-4" />
                    <span className="hidden sm:inline">Cancel</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
              
              {/* Profile Image Section */}
              <div className="flex flex-col items-center lg:items-start flex-shrink-0">
                <div className="relative">
                  <img
                    src={instructorProfileData.profileImage}
                    alt={instructorProfileData.name}
                    className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-xl object-cover shadow-md"
                  />
                  <button className="absolute bottom-2 right-2 bg-blue-900 hover:bg-blue-800 text-white rounded-full p-2 shadow-lg transition-colors">
                    <Edit2 className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
                <h3 className="mt-4 text-lg sm:text-xl font-semibold text-gray-900 text-center lg:text-left">
                  {instructorProfileData.name}
                </h3>
              </div>

              {/* Profile Info Section */}
              <div className="flex-1 space-y-5 sm:space-y-6 pt-8 sm:pt-0">
                
                {/* Description */}
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">Description</h3>
                  <div className={`rounded-lg p-3 sm:p-4 border transition-all ${
                    isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'
                  }`}>
                    {isEditMode ? (
                      <textarea
                        value={editedData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="w-full h-24 sm:h-28 md:h-32 p-2 sm:p-3 border border-gray-300 rounded-lg text-sm sm:text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter description..."
                      />
                    ) : (
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                        {editedData.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subjects */}
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">Subjects</h3>
                  <div className={`rounded-lg p-3 sm:p-4 border transition-all ${
                    isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'
                  }`}>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={editedData.subjects}
                        onChange={(e) => handleInputChange('subjects', e.target.value)}
                        className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter subjects..."
                      />
                    ) : (
                      <p className="text-gray-700 text-sm sm:text-base">
                        {editedData.subjects}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Stats Container */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Courses</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm sm:text-base font-medium underline">
              View Analytics
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            
            {/* Students Taught Card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl p-5 sm:p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col justify-between h-full min-h-[140px] sm:min-h-[160px]">
                <div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                    {instructorProfileData.courses.studentsTaught}
                  </div>
                  <p className="text-blue-100 text-sm sm:text-base">Students Taught</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 sm:p-2.5 rounded-lg w-fit mt-4">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
            </div>

            {/* Total Assignments Card */}
            <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-xl p-5 sm:p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col justify-between h-full min-h-[140px] sm:min-h-[160px]">
                <div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                    {instructorProfileData.courses.totalAssignmentsCreated}
                  </div>
                  <p className="text-purple-100 text-sm sm:text-base">Total Assignments Created</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 sm:p-2.5 rounded-lg w-fit mt-4">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
            </div>

            {/* Total Mock Interview Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-xl p-5 sm:p-6 text-white shadow-lg hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
              <div className="flex flex-col justify-between h-full min-h-[140px] sm:min-h-[160px]">
                <div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                    {instructorProfileData.courses.totalMockInterview}
                  </div>
                  <p className="text-green-100 text-sm sm:text-base">Total Mock Interviews</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 sm:p-2.5 rounded-lg w-fit mt-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      {showSuccessOverlay && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 shadow-2xl flex flex-col items-center gap-4 max-w-sm w-full animate-in fade-in zoom-in duration-300">
            <div className="bg-green-100 rounded-full p-3 sm:p-4">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 text-center">
              Updated Successfully!
            </h2>
            <p className="text-gray-600 text-sm sm:text-base text-center">
              Your profile details have been updated.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}