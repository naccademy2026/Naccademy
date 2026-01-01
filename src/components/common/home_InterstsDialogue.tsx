import React, { useState } from "react";

interface InterestsDialogueProps {
  isOpen: boolean;
  onClose: () => void;
}

const InterestsDialogue: React.FC<InterestsDialogueProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedField, setSelectedField] = useState<string>("");
  const [selectedOccupation, setSelectedOccupation] = useState<string>("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const fieldOptions = [
    "Testing",
    "Development",
    "DevOps",
    "AI/ML",
    "Cybersecurity",
    "UI/UX Design",
    "Data Analytics",
    "Other",
  ];

  const occupationOptions = [
    "Python Developer",
    "Java Developer",
    "Full Stack Developer",
    "QA Engineer",
    "DevOps Engineer",
    "Data Scientist",
    "UI/UX Designer",
    "Security Engineer",
  ];

  const skillOptions = [
    "Figma",
    "C++",
    "C",
    "React",
    "Python",
    "Java",
    "Angular",
    "Node JS",
  ];

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const interests = {
      field: selectedField,
      occupation: selectedOccupation,
      skills: selectedSkills,
    };
    console.log("User Interests Submitted:", interests);
    // TODO: Send to backend or store in state management
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Dimmed Background Overlay */}
      <div
        className="absolute inset-0 bg-black/75 z-40"
        onClick={onClose}
      ></div>

      {/* Dialogue Content */}
      <div role="dialog" aria-modal="true" aria-labelledby="interests-title" className="relative z-50 bg-white rounded-2xl shadow-2xl w-full max-w-md md:max-w-2xl mx-4 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 id="interests-title" className="text-2xl md:text-3xl font-bold text-black mb-2">
            Interests
          </h2>
          <p className="text-black text-sm md:text-base">
            Please select topics based on your interest.            
            
          </p>
          {/* <div className="flex justify-center gap-2 mt-4">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2 w-8 rounded-full transition-colors ${
                  step === currentStep
                    ? "bg-[#031D4F]"
                    : step < currentStep
                    ? "bg-[#031D4F]"
                    : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div> */}
        </div>

        {/* Step 1: What field are you learning for? */}
        {/*//ADD SOME MORE PADDING */}
        <div className="p-4">
        {currentStep === 1 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-8">
              What field are you learning for?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8">
              {fieldOptions.map((field) => (
                <button
                  key={field}
                  onClick={() => setSelectedField(field)}
                  className={`py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-200 ${
                    selectedField === field
                      ? "bg-[#031D4F] text-white border-2 border-[#031D4F]"
                      : "bg-white text-gray-700 border-2 border-gray-300 hover:border-[#031D4F] hover:text-[#031D4F]"
                  }`}
                >
                  {field}
                </button>
              ))}
            </div>
          </div>
        )}
        </div>

        {/* Step 2: What occupation do you want to pursue? */}
        {currentStep === 2 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-8">
              What occupation do you want to pursue?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8">
              {occupationOptions.map((occupation) => (
                <button
                  key={occupation}
                  onClick={() => setSelectedOccupation(occupation)}
                  className={`py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-200 ${
                    selectedOccupation === occupation
                      ? "bg-[#031D4F] text-white border-2 border-[#031D4F]"
                      : "bg-white text-gray-700 border-2 border-gray-300 hover:border-[#031D4F] hover:text-[#031D4F]"
                  }`}
                >
                  {occupation}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: What skills are you interested in learning? */}
        {currentStep === 3 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-8">
              What skills are you interested in learning?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8">
              {skillOptions.map((skill) => (
                <button
                  key={skill}
                  onClick={() => handleSkillToggle(skill)}
                  className={`py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-medium transition-all duration-200 ${
                    selectedSkills.includes(skill)
                      ? "bg-[#031D4F] text-white border-2 border-[#031D4F]"
                      : "bg-white text-gray-700 border-2 border-gray-300 hover:border-[#031D4F] hover:text-[#031D4F]"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              You can select multiple skills
            </p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-col-reverse sm:flex-row gap-4 mt-8">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="flex-1 bg-gray-300 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              Back
            </button>
          )}
          {currentStep < 3 && (
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !selectedField) ||
                (currentStep === 2 && !selectedOccupation)
              }
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                (currentStep === 1 && !selectedField) ||
                (currentStep === 2 && !selectedOccupation)
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-[#031D4F] text-white hover:bg-[#042a6b]"
              }`}
            >
              Next
            </button>
          )}
          {currentStep === 3 && (
            <button
              onClick={handleSubmit}
              className="flex-1 bg-[#031D4F] text-white py-3 rounded-lg font-semibold hover:bg-[#042a6b] transition-colors"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterestsDialogue;
