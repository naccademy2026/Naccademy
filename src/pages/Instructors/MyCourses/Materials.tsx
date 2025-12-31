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
  const [activeTab] = useState("Materials");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [materials, setMaterials] = useState<Material[]>(materialsData);

  const handleUpload = (file: File) => {
    const newMaterial: Material = {
      id: materials.length + 1,
      title: file.name.replace(/\.[^/.]+$/, ""),
      uploadDate: new Date().toLocaleDateString("en-GB"),
      icon: MaterialBookIcon
    };

    setMaterials([...materials, newMaterial]);
  };

  return (
    <div style={{ padding: "0px", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mada:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        .materials-wrapper {
          max-width: 1200px;
          font-family: 'Mada', sans-serif;
          margin: 0;
          width: 100%;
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
          padding: 8px;
          color: #000000;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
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
          overflow: hidden;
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
          background-color: #ffffff;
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
          word-wrap: break-word;
        }

        .material-date {
          font-size: 12px;
          color: #6b7280;
          margin: 0;
        }

        /* Tablet Responsive (768px - 1023px) */
        @media (max-width: 1023px) and (min-width: 768px) {
          .materials-wrapper {
            padding: 0 16px;
          }

          .materials-header-container {
            height: 50px;
            padding: 0 14px;
            margin-bottom: 20px;
          }

          .materials-title {
            font-size: 15px;
          }

          .materials-content-container {
            padding: 24px;
          }

          .materials-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 20px;
          }

          .material-card {
            padding: 16px;
          }

          .material-icon {
            width: 80px;
            height: 100px;
          }

          .material-img {
            width: 80px;
          }

          .material-title {
            font-size: 13px;
          }

          .material-date {
            font-size: 11px;
          }
        }

        /* Mobile Responsive (max-width: 767px) - Horizontal Scroll */
        @media (max-width: 767px) {
          .materials-wrapper {
            padding: 0 12px;
          }

          .materials-header-container {
            height: 48px;
            padding: 0 12px;
            margin-bottom: 16px;
            border-radius: 8px;
          }

          .materials-title {
            font-size: 14px;
          }

          .add-button {
            padding: 6px;
          }

          .materials-content-container {
            padding: 20px 16px;
            border-radius: 8px;
          }

          /* Horizontal scroll grid for mobile */
          .materials-grid {
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: minmax(140px, 140px);
            gap: 16px;
            overflow-x: auto;
            overflow-y: hidden;
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
            padding-bottom: 8px;
          }

          /* Hide scrollbar for cleaner look but keep functionality */
          .materials-grid::-webkit-scrollbar {
            height: 6px;
          }

          .materials-grid::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }

          .materials-grid::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
          }

          .materials-grid::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }

          .material-card {
            padding: 14px;
            min-width: 140px;
            max-width: 140px;
            flex-shrink: 0;
          }

          .material-icon {
            width: 70px;
            height: 90px;
          }

          .material-img {
            width: 70px;
          }

          .material-title {
            font-size: 13px;
            line-height: 1.3;
          }

          .material-date {
            font-size: 10px;
          }
        }

        /* Extra Small Mobile (max-width: 480px) */
        @media (max-width: 480px) {
          .materials-wrapper {
            padding: 0 8px;
          }

          .materials-header-container {
            height: 44px;
            padding: 0 10px;
            margin-bottom: 12px;
          }

          .materials-title {
            font-size: 13px;
          }

          .materials-content-container {
            padding: 16px 12px;
          }

          .materials-grid {
            grid-auto-columns: minmax(130px, 130px);
            gap: 12px;
          }

          .material-card {
            padding: 12px;
            min-width: 130px;
            max-width: 130px;
          }

          .material-icon {
            width: 65px;
            height: 85px;
          }

          .material-img {
            width: 65px;
          }

          .material-title {
            font-size: 12px;
          }

          .material-date {
            font-size: 9px;
          }
        }

        /* Very Small Devices (max-width: 360px) */
        @media (max-width: 360px) {
          .materials-header-container {
            height: 42px;
          }

          .materials-title {
            font-size: 12px;
          }

          .materials-grid {
            grid-auto-columns: minmax(120px, 120px);
            gap: 10px;
          }

          .material-card {
            padding: 10px;
            min-width: 120px;
            max-width: 120px;
          }

          .material-icon {
            width: 60px;
            height: 80px;
          }

          .material-img {
            width: 60px;
          }

          .material-title {
            font-size: 11px;
          }

          .material-date {
            font-size: 9px;
          }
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
            }}
            aria-label="Add material"
          >
            <Plus size={20} />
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
