import React, { useState } from "react";
import { Plus } from "lucide-react";
import UploadDocument from "./UploadDocument";
import MaterialBookIcon from "../../../assets/images/image_ReadingBook.svg";
import { materialsData } from "../../../data/data";

interface Course {
  id: string | number;
  courseCode: string;
  title: string;
  date: string;
  image: string;
  instructors?: Array<{ id: string; avatar: string }>;
}

interface Batch {
  batchCode: string;
  batchName: string;
  sessionDate: string;
  time: string;
  status: string;
  students: number;
  sessionLink: string;
}

interface Material {
  id: number;
  title: string;
  uploadDate: string;
  icon: string;
}

interface MaterialsProps {
  course: Course;
  batch: Batch;
  onBack: () => void;
}

const Materials: React.FC<MaterialsProps> = () => {
  const [activeTab, setActiveTab] = useState("Materials");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [materials, setMaterials] = useState<Material[]>(materialsData);

  const handleAddMaterial = () => {
    setIsUploadModalOpen(true);
  };

  const handleUpload = (file: File) => {
    const newMaterial: Material = {
      id: materials.length + 1,
      title: file.name.replace(/\.[^/.]+$/, ""),
      uploadDate: new Date().toLocaleDateString("en-GB"),
      icon: MaterialBookIcon
    };

    setMaterials([...materials, newMaterial]);
  };

  function setShowUpload(arg0: boolean) {
    throw new Error("Function not implemented.");
  }

  return (
    <div style={{ padding: "0px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        .materials-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin: 0;
        }

        .materials-header-container {
          width: 100%;
          height: 54px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 0px 16px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .materials-title {
          font-size: 16px;
          font-weight: 600;
          color: #000000;
          margin: 0;
        }

        .add-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          color: #000000;
          transition: color 0.2s;
        }

        .add-button:hover {
          color: #1e3a8a;
        }

        .materials-content-container {
          width: 100%;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
        }

        .materials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 24px;
        }

        .material-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 20px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .material-card:hover {
          border-color: #1e3a8a;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .material-icon {
          width: 90px;
          height: 110px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .material-img {
          width: 90px;
          height: auto;
          object-fit: contain;
        }
        .material-info {
          text-align: center;
          width: 100%;
        }

        .material-title {
          font-size: 14px;
          font-weight: 600;
          color: #000000;
          margin: 0 0 4px 0;
        }

        .material-date {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
        }
      `}</style>

      <div className="materials-wrapper">
        
        {/* Header */}
        <div className="materials-header-container">
          <h2 className="materials-title">Materials</h2>
          <button
            className="add-button"
            onClick={() => {
              setIsUploadModalOpen(true);

              // Let modal render, still inside SAME event loop → allowed by browser
            }}
          >
            <Plus />
          </button>


        </div>

        {/* Content */}
        {activeTab === "Materials" && (
          <div className="materials-content-container">
            <div className="materials-grid">
              {materials.map((material) => (
                <div key={material.id} className="material-card">
                  
                  {/* IMAGE ICON */}
                  <div className="material-icon">
                    <img src={MaterialBookIcon} alt="Material" className="material-img" />
                  </div>

                  <div className="material-info">
                    <p className="material-title">{material.title}</p>
                    <p className="material-date">Uploaded on : {material.uploadDate}</p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      <UploadDocument
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
      />
    </div>
  );
};

export default Materials;
