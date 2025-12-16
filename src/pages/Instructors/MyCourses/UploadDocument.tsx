import React from "react";
import { X } from "lucide-react";
import UploadIllustration from "../../../assets/images/image_Upload.svg";
import {useState, useEffect, useRef } from "react";

interface UploadDocumentProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File) => void;
}
const UploadDocument: React.FC<UploadDocumentProps> = ({
  isOpen,
  onClose,
  onUpload,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  useEffect(() => {
  if (isOpen) {
    const timer = setTimeout(() => {
      fileInputRef.current?.click();
    }, 300);

    return () => clearTimeout(timer);
  }
}, [isOpen]);


  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      simulateUploadProgress();
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
      simulateUploadProgress();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const simulateUploadProgress = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 86) {
          clearInterval(interval);
          return 86;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleUpload = () => {
    if (selectedFile) {
      onUpload(selectedFile);
      handleClose();
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    onClose();
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  return (
    <>
      <style>{`
        .upload-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Mada', sans-serif;
          z-index: 1000;
        }

        .upload-modal {
          background: white;
          border-radius: 12px;
          width: 543px;
          height: 645.54px;
          padding: 24px;
          display: flex;
          flex-direction: column;
        }

        /* WRAPPER CONTAINER */
        .container-wrapper {
          display: flex;
          flex-direction: column;
          height: 100%;
          gap: 20px;
        }

        /* HEADER CONTAINER */
        .container-header {
          text-align: center;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 12px 0;
          width: 495px;
          height: 54px;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 600;
          margin: 0;
        }

        /* IMAGE CONTAINER */
        .container-image {
          flex-grow: 1;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
        }

        .upload-illustration {
          width: 495px !important;
          height: 393.54px !important;
          object-fit: contain;
        }


        /* FILE PREVIEW CONTAINER */
        .container-preview {
          border: 1px solid #e5e7eb;
          padding: 12px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .progress {
          height: 4px;
          background: #3b82f6;
        }

        /* BUTTONS */
        .upload-actions {
          margin-top: auto;
          display: flex;
          justify-content: center;
          gap: 24px;
        }

        .action-btn {
          width: 133px;
          height: 40px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .cancel-btn {
          background: white;
          border: 2px solid #0b1e55;
          color: #0b1e55;
        }

        .upload-btn {
          background: #0b1e55;
          color: white;
          border: none;
        }

        .upload-btn:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }
      `}</style>

      <div className="upload-overlay" onClick={handleClose}>
        <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
          
          {/* MAIN WRAPPER */}
          <div className="container-wrapper">

            {/* 1️⃣ HEADER CONTAINER */}
            <div className="container-header">
              <h2 className="modal-title">Upload Document</h2>
            </div>

            {/* 2️⃣ IMAGE UPLOAD CONTAINER */}
            <div
              className=""
              onClick={() => document.getElementById("file-input")?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <img src={UploadIllustration} className="upload-illustration" />
            </div>
            <input
              id="upload-file-input"
              ref={fileInputRef}
              type="file"
              style={{ display: "none" }}
              onChange={handleFileSelect}
            />

            {/* 3️⃣ FILE PREVIEW CONTAINER */}
            {selectedFile && (
              <div className="container-preview">
                <span>📄</span>
                <div style={{ flexGrow: 1 }}>
                  <p>{selectedFile.name}</p>
                  <div className="progress" style={{ width: `${uploadProgress}%` }}></div>
                </div>
                <button onClick={handleRemoveFile}>
                  <X size={18} />
                </button>
              </div>
            )}

            {/* 4️⃣ BUTTON SECTION */}
            <div className="upload-actions">
              <button className="action-btn cancel-btn" onClick={handleClose}>
                Cancel
              </button>
              <button
                className="action-btn upload-btn"
                onClick={handleUpload}
                disabled={!selectedFile}
              >
                Upload
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default UploadDocument;
