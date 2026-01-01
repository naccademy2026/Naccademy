import React from "react";
import CreateAssignmentModal from "../../Instructors/MyCourses/CreateAssignmentModal";

interface CreateAssignmentPageProps {
  onClose: () => void;
}

const CreateAssignmentPage: React.FC<CreateAssignmentPageProps> = ({ onClose }) => {
  return (
    <CreateAssignmentModal
      open={true}
      onClose={onClose}
    />
  );
};

export default CreateAssignmentPage;
