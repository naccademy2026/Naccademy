import { useState } from 'react';
import { instructorProfileData } from '../../data/data';
import { Edit2, X, Check } from 'lucide-react';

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
      <div className="w-full max-w-4xl mx-auto px-0">
        {/* Header Container */}
        <div className="bg-white rounded-lg shadow-sm mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center min-h-14 sm:h-16 md:h-20 px-4 sm:px-6 md:px-8">
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 break-words">My nAcademy Profile</h1>
          </div>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-8 mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col gap-3 mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">Profile Details</h2>
            <div className="flex items-center gap-2 flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.57901 0.294389C7.73476 -0.0981296 8.26526 -0.0981296 8.42101 0.294389L10.3051 5.04265C10.3707 5.20813 10.5192 5.3212 10.6896 5.33552L15.5799 5.74648C15.9841 5.78045 16.1481 6.3093 15.84 6.58586L12.1141 9.93141C11.9843 10.048 11.9276 10.231 11.9672 10.4052L13.1055 15.4075C13.1997 15.821 12.7705 16.1479 12.4244 15.9262L8.23763 13.2457C8.09172 13.1523 7.90824 13.1523 7.76232 13.2457L3.57558 15.9262C3.22947 16.1479 2.80031 15.821 2.89442 15.4075L4.03273 10.4052C4.0724 10.231 4.01569 10.048 3.88584 9.93141L0.159971 6.58586C-0.148037 6.3093 0.0158931 5.78045 0.42015 5.74648L5.31042 5.33552C5.48085 5.3212 5.62931 5.20813 5.69497 5.04265L7.57901 0.294389Z" fill="#031D4F"/>
              </svg>
              <span className="text-gray-800 font-bold text-lg">{instructorProfileData.rating}</span>
            </div>
          </div>

          {/* Inner Container */}
          <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 border border-gray-300 relative">
            {/* Edit Button Top Right */}
            {!isEditMode && (
              <button 
                onClick={handleEditClick}
                className="absolute bg-blue-900 hover:bg-blue-800 text-white shadow-lg transition-colors rounded flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9" 
                style={{ top: '12px', right: '12px' }}
              >
                <Edit2 className="w-5 sm:w-4 h-5 sm:h-4" />
              </button>
            )}

            {/* Save/Cancel Buttons in Edit Mode */}
            {isEditMode && (
              <div className="absolute top-12 sm:top-14 right-3 left-3 sm:left-auto flex gap-2 z-10 sm:flex-row flex-row">
                <button 
                  onClick={handleSave}
                  className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700 active:bg-green-800 text-white rounded-md px-2 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 transition-colors text-xs sm:text-sm whitespace-nowrap min-h-10 sm:min-h-9"
                >
                  <Check className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button 
                  onClick={handleCancel}
                  className="flex-1 sm:flex-none bg-gray-500 hover:bg-gray-600 active:bg-gray-700 text-white rounded-md px-2 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 transition-colors text-xs sm:text-sm whitespace-nowrap min-h-10 sm:min-h-9"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {/* Profile Image Section */}
              <div className="relative flex-shrink-0 mx-auto md:mx-0">
                <img
                  src={instructorProfileData.profileImage}
                  alt={instructorProfileData.name}
                  className="w-40 h-40 sm:w-48 sm:h-48 rounded-lg object-cover"
                />
                <button className="absolute bottom-2 right-2 bg-blue-900 hover:bg-blue-800 text-white rounded-full shadow-lg transition-colors flex items-center justify-center" style={{ width: '32px', height: '32px' }}>
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Info Section */}
              <div className="flex-1 space-y-4 w-full">
                {/* Description */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">Description</h3>
                  <div className={`rounded-lg p-4 border w-full ${isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}`}>
                    {isEditMode ? (
                      <textarea
                        value={editedData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="w-full h-24 sm:h-12 p-2 border border-gray-300 rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-700 text-sm leading-relaxed break-words">
                        {editedData.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subjects */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">Subjects</h3>
                  <div className={`rounded-lg p-4 border w-full ${isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}`}>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={editedData.subjects}
                        onChange={(e) => handleInputChange('subjects', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-700 text-sm break-words">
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
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800">Courses</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium whitespace-nowrap">
              View Analytics
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Students Taught Card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg p-6 text-white shadow-lg">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="text-3xl md:text-4xl font-bold">{instructorProfileData.courses.studentsTaught}</div>
                  <p className="text-blue-100 mt-2 text-sm">Students Taught</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg w-fit mt-4">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Assignments Card */}
            <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-lg p-6 text-white shadow-lg">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="text-3xl md:text-4xl font-bold">{instructorProfileData.courses.totalAssignmentsCreated}</div>
                  <p className="text-purple-100 mt-2 text-sm">Total Assignments Created</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg w-fit mt-4">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Mock Interview Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-lg p-6 text-white shadow-lg sm:col-span-2 lg:col-span-1">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="text-3xl md:text-4xl font-bold">{instructorProfileData.courses.totalMockInterview}</div>
                  <p className="text-green-100 mt-2 text-sm">Total Mock Interview</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg w-fit mt-4">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      {showSuccessOverlay && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 md:p-8 shadow-2xl flex flex-col items-center gap-4 max-w-sm w-full">
            <div className="bg-green-100 rounded-full p-3">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 text-center">Updated Successfully!</h2>
            <p className="text-gray-600 text-sm text-center">Your profile details have been updated.</p>
          </div>
        </div>
      )}
    </div>
  );
}