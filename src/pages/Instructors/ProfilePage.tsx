import React, { useState } from 'react';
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
    <div className="bg-gray-50 min-h-screen p-8">
      <div style={{ marginLeft: '20px' }}>
        {/* Header Container */}
        <div className="bg-white rounded-lg shadow-sm mb-8" style={{ width: '762px', height: '79px' }}>
          <div className="flex items-center h-full px-8">
            <h1 className="text-2xl font-semibold text-gray-800">My nAcademy Profile</h1>
          </div>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8" style={{ width: '762px', height: 'auto' }}>
          <div className="flex justify-between items-start mb-6" style={{ height: '26px' }}>
            <h2 className="text-2xl font-semibold text-gray-800">Profile Details</h2>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.57901 0.294389C7.73476 -0.0981296 8.26526 -0.0981296 8.42101 0.294389L10.3051 5.04265C10.3707 5.20813 10.5192 5.3212 10.6896 5.33552L15.5799 5.74648C15.9841 5.78045 16.1481 6.3093 15.84 6.58586L12.1141 9.93141C11.9843 10.048 11.9276 10.231 11.9672 10.4052L13.1055 15.4075C13.1997 15.821 12.7705 16.1479 12.4244 15.9262L8.23763 13.2457C8.09172 13.1523 7.90824 13.1523 7.76232 13.2457L3.57558 15.9262C3.22947 16.1479 2.80031 15.821 2.89442 15.4075L4.03273 10.4052C4.0724 10.231 4.01569 10.048 3.88584 9.93141L0.159971 6.58586C-0.148037 6.3093 0.0158931 5.78045 0.42015 5.74648L5.31042 5.33552C5.48085 5.3212 5.62931 5.20813 5.69497 5.04265L7.57901 0.294389Z" fill="#031D4F"/>
              </svg>
              <span className="text-gray-800 font-bold text-lg">{instructorProfileData.rating}</span>
            </div>
          </div>

          {/* Inner Container */}
          <div className="bg-white rounded-lg p-6 border border-gray-300 relative" style={{ width: '714px', height: 'auto' }}>
            {/* Edit Button Top Right */}
            {!isEditMode && (
              <button 
                onClick={handleEditClick}
                className="absolute bg-blue-900 hover:bg-blue-800 text-white shadow-lg transition-colors" 
                style={{ width: '32px', height: '32px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', top: '24px', right: '24px' }}
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}

            {/* Save/Cancel Buttons in Edit Mode */}
            {isEditMode && (
              <div className="absolute top-24 right-24 flex gap-3">
                <button 
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white rounded-md px-4 py-2 flex items-center gap-2 transition-colors"
                >
                  <Check className="w-4 h-4" />
                  Save
                </button>
                <button 
                  onClick={handleCancel}
                  className="bg-gray-500 hover:bg-gray-600 text-white rounded-md px-4 py-2 flex items-center gap-2 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            )}

            <div className="flex gap-6 h-full">
              {/* Profile Image Section */}
              <div className="relative flex-shrink-0">
                <img
                  src={instructorProfileData.profileImage}
                  alt={instructorProfileData.name}
                  className="w-48 h-48 rounded-lg object-cover"
                />
                <button className="absolute bottom-2 right-2 bg-blue-900 hover:bg-blue-800 text-white rounded-full shadow-lg transition-colors" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Info Section */}
              <div className="flex-1 space-y-4 pr-4">
                {/* Description */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">Description</h3>
                  <div className={`rounded-lg p-4 border ${isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}`} style={{ width: '457px', minHeight: '62px' }}>
                    {isEditMode ? (
                      <textarea
                        value={editedData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="w-full h-12 p-2 border border-gray-300 rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {editedData.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subjects */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">Subjects</h3>
                  <div className={`rounded-lg p-4 border ${isEditMode ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'}`} style={{ width: '457px', minHeight: '41px' }}>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={editedData.subjects}
                        onChange={(e) => handleInputChange('subjects', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-700 text-sm">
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
        <div className="bg-white rounded-lg shadow-sm p-8" style={{ width: '762px', height: '248px' }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Courses</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View Analytics
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-6">
            {/* Students Taught Card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg p-6 text-white shadow-lg h-full">
              <div className="flex justify-between items-start h-full flex-col">
                <div>
                  <div className="text-4xl font-bold">{instructorProfileData.courses.studentsTaught}</div>
                  <p className="text-blue-100 mt-2 text-sm">Students Taught</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg self-end">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Assignments Card */}
            <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-lg p-6 text-white shadow-lg h-full">
              <div className="flex justify-between items-start h-full flex-col">
                <div>
                  <div className="text-4xl font-bold">{instructorProfileData.courses.totalAssignmentsCreated}</div>
                  <p className="text-purple-100 mt-2 text-sm">Total Assignments Created</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg self-end">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Mock Interview Card */}
            <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-lg p-6 text-white shadow-lg h-full">
              <div className="flex justify-between items-start h-full flex-col">
                <div>
                  <div className="text-4xl font-bold">{instructorProfileData.courses.totalMockInterview}</div>
                  <p className="text-green-100 mt-2 text-sm">Total Mock Interview</p>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg self-end">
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 shadow-2xl flex flex-col items-center gap-4">
            <div className="bg-green-100 rounded-full p-3">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Updated Successfully!</h2>
            <p className="text-gray-600 text-sm">Your profile details have been updated.</p>
          </div>
        </div>
      )}
    </div>
  );
}