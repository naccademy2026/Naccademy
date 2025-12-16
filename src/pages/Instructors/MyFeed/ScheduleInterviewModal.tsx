import React from "react";

type Props = {
  onClose: () => void;
};

const ScheduleInterviewModal: React.FC<Props> = ({ onClose }) => {
  return (
    /* Overlay */
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* Modal Box */}
      <div className="bg-white w-[440px] rounded-xl p-6">
        {/* Inner Border */}
        <div className="border rounded-lg p-6">
          {/* Title */}
          <h2 className="text-center font-semibold text-blue-900 mb-6">
            Schedule Interview
          </h2>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-6 mb-4">
            <div>
              <label className="text-sm block mb-1">Date :</label>
              <div className="relative">
                <input
                  type="date"
                  className="w-full border rounded-md px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm block mb-1">Time :</label>
              <input
                type="text"
                placeholder="00:00 AM/PM"
                className="w-full border rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Mode */}
          <div className="mb-4">
            <label className="text-sm block mb-1">Mode :</label>
            <select className="w-full border rounded-md px-3 py-2 text-sm">
              <option>Online</option>
              <option>Offline</option>
            </select>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="text-sm block mb-1">Name :</label>
            <input
              type="text"
              defaultValue="Anil"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
          </div>

          {/* Mail */}
          <div className="mb-6">
            <label className="text-sm block mb-1">mail id :</label>
            <input
              type="email"
              defaultValue="anil@gmail.com"
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-6">
            <button
              onClick={onClose}
              className="px-8 py-2 border border-blue-500 text-blue-600 rounded-full text-sm"
            >
              Cancel
            </button>

            <button
              className="px-8 py-2 bg-blue-900 text-white rounded-full text-sm"
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleInterviewModal;
