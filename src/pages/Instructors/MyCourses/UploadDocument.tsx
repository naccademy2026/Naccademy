import React from "react";
import { X } from "lucide-react";
import UploadIllustration from "../../../assets/images/image_Upload.svg";
import { useState, useEffect, useRef } from "react";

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
  const [, setIsDragging] = useState(false);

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
        * {
          box-sizing: border-box;
        }

        .upload-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Mada', sans-serif;
          z-index: 1000;
          padding: 16px;
        }

        .upload-modal {
          background: white;
          border-radius: 12px;
          width: 100%;
          max-width: 543px;
          height: auto;
          max-height: 90vh;
          padding: 24px;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          position: relative;
        }

        // .close-btn {
        //   position: absolute;
        //   top: 12px;
        //   right: 12px;
        //   background: none;
        //   border: none;
        //   cursor: pointer;
        //   color: #6b7280;
        //   padding: 4px;
        //   display: flex;
        //   align-items: center;
        //   justify-content: center;
        //   border-radius: 4px;
        //   transition: all 0.2s;
        // }

        // .close-btn:hover {
        //   background: #f3f4f6;
        //   color: #ef4444;
        // }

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
          width: 100%;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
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
          padding: 20px;
          min-height: 300px;
        }

        .upload-illustration {
          width: 100% !important;
          height: auto !important;
          max-width: 495px;
          max-height: 393.54px;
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
          background: #f9fafb;
        }

        .file-info {
          flex-grow: 1;
          min-width: 0;
        }

        .file-name {
          font-size: 14px;
          margin: 0 0 8px 0;
          word-break: break-word;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: #e5e7eb;
          border-radius: 2px;
          overflow: hidden;
        }

        .progress {
          height: 100%;
          background: #3b82f6;
          transition: width 0.3s ease;
        }

        .remove-file-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: all 0.2s;
        }

        .remove-file-btn:hover {
          background: #f3f4f6;
          color: #ef4444;
        }

        /* BUTTONS */
        .upload-actions {
          margin-top: auto;
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .action-btn {
          width: 133px;
          height: 40px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cancel-btn {
          background: white;
          border: 2px solid #0b1e55;
          color: #0b1e55;
        }

        .cancel-btn:hover {
          background: #f3f4f6;
        }

        .upload-btn {
          background: #0b1e55;
          color: white;
          border: none;
        }

        .upload-btn:hover:not(:disabled) {
          background: #091638;
        }

        .upload-btn:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        /* Tablet Responsive (768px - 1023px) */
        @media (max-width: 1023px) and (min-width: 768px) {
          .upload-modal {
            max-width: 500px;
            padding: 20px;
          }

          .close-btn {
            top: 10px;
            right: 10px;
          }

          .container-wrapper {
            gap: 16px;
          }

          .container-header {
            height: 50px;
          }

          .modal-title {
            font-size: 18px;
          }

          .container-image {
            min-height: 280px;
            padding: 16px;
          }

          .upload-illustration {
            max-width: 450px;
            max-height: 350px;
          }

          .action-btn {
            width: 120px;
            height: 38px;
            font-size: 13px;
          }

          .upload-actions {
            gap: 20px;
          }
        }

        /* Mobile Responsive (max-width: 767px) */
        @media (max-width: 767px) {
          .upload-overlay {
            padding: 12px;
            align-items: flex-end;
          }

          .upload-modal {
            max-width: 95%;
            width: 95%;
            max-height: 85vh;
            padding: 32px 20px 20px 20px;
            border-radius: 16px 16px 0 0;
            margin: 0 auto;
          }

          .close-btn {
            top: 8px;
            right: 8px;
          }

          .container-wrapper {
            gap: 16px;
          }

          .container-header {
            height: 48px;
            padding: 10px 0;
          }

          .modal-title {
            font-size: 16px;
          }

          .container-image {
            min-height: 240px;
            padding: 16px;
          }

          .upload-illustration {
            max-width: 100%;
            max-height: 280px;
          }

          .container-preview {
            padding: 10px;
            gap: 10px;
          }

          .file-name {
            font-size: 13px;
          }

          .upload-actions {
            gap: 16px;
            width: 100%;
          }

          .action-btn {
            flex: 1;
            min-width: 110px;
            height: 42px;
            font-size: 14px;
          }
        }

        /* Small Mobile (max-width: 480px) */
        @media (max-width: 480px) {
          .upload-overlay {
            padding: 0;
            align-items: flex-end;
          }

          .upload-modal {
            width: 100%;
            max-width: 100%;
            max-height: 90vh;
            padding: 28px 14px 18px 14px;
            border-radius: 20px 20px 0 0;
          }

          .close-btn {
            top: 6px;
            right: 6px;
            width: 28px;
            height: 28px;
          }

          .container-wrapper {
            gap: 14px;
          }

          .container-header {
            height: 46px;
          }

          .modal-title {
            font-size: 15px;
          }

          .container-image {
            min-height: 200px;
            padding: 12px;
          }

          .upload-illustration {
            max-height: 240px;
          }

          .container-preview {
            padding: 10px;
            gap: 8px;
          }

          .file-name {
            font-size: 12px;
          }

          .remove-file-btn {
            width: 28px;
            height: 28px;
          }

          .upload-actions {
            gap: 12px;
          }

          .action-btn {
            height: 40px;
            font-size: 13px;
            min-width: 100px;
          }
        }

        /* Extra Small Mobile (max-width: 360px) */
        @media (max-width: 360px) {
          .upload-modal {
            width: 100%;
            max-width: 100%;
            padding: 28px 12px 16px 12px;
            max-height: 92vh;
          }

          // .close-btn {
          //   top: 6px;
          //   right: 6px;
          //   width: 26px;
          //   height: 26px;
          // }

          .container-wrapper {
            gap: 12px;
          }

          .container-header {
            height: 44px;
          }

          .modal-title {
            font-size: 14px;
          }

          .container-image {
            min-height: 180px;
            padding: 10px;
          }

          .upload-illustration {
            max-height: 200px;
          }

          .file-name {
            font-size: 11px;
          }

          .remove-file-btn {
            width: 26px;
            height: 26px;
          }

          .action-btn {
            height: 38px;
            font-size: 12px;
            min-width: 90px;
          }

          .upload-actions {
            gap: 10px;
          }
        }
      `}</style>

      <div className="upload-overlay" onClick={handleClose}>
        <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
          {/* <button 
            className="close-btn" 
            onClick={handleClose}
            aria-label="Close dialog"
            title="Close"
          >
            <X size={20} />
          </button> */}

          {/* MAIN WRAPPER */}
          <div className="container-wrapper">
            {/* 1️⃣ HEADER CONTAINER */}
            <div className="container-header">
              <h2 className="modal-title">Upload Document</h2>
            </div>

            {/* 2️⃣ IMAGE UPLOAD CONTAINER */}
            <div
              className="container-image"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <img 
                src={UploadIllustration} 
                className="upload-illustration" 
                alt="Upload illustration"
              />
            </div>
            <input
              id="upload-file-input"
              ref={fileInputRef}
              type="file"
              style={{ display: "none" }}
              onChange={handleFileSelect}
              accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
            />

            {/* 3️⃣ FILE PREVIEW CONTAINER */}
            {selectedFile && (
              <div className="container-preview">
                <span style={{ fontSize: "24px" }}>📄</span>
                <div className="file-info">
                  <p className="file-name">{selectedFile.name}</p>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
                <button 
                  className="remove-file-btn" 
                  onClick={handleRemoveFile}
                  aria-label="Remove file"
                >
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
