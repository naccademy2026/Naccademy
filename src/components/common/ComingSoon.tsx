import React from "react";

interface ComingSoonProps {
  title?: string;
  description?: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({
  title = "Coming Soon",
  description = "This feature is under development. We're working hard to bring you something amazing!",
}) => {
  return (
    <div className="coming-soon-container">
      <style>{`
        .coming-soon-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 60vh;
          padding: 40px 20px;
          text-align: center;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 12px;
          margin: 20px;
        }

        .coming-soon-icon {
          font-size: 80px;
          margin-bottom: 20px;
          animation: bounce 2s infinite;
        }

        .coming-soon-title {
          font-size: 36px;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 12px;
          font-family: 'Mada', sans-serif;
        }

        .coming-soon-description {
          font-size: 16px;
          color: #6b7280;
          margin-bottom: 30px;
          max-width: 500px;
          line-height: 1.6;
          font-family: 'Mada', sans-serif;
        }

        .coming-soon-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: 'Mada', sans-serif;
        }

        .coming-soon-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @media (max-width: 768px) {
          .coming-soon-container {
            min-height: 50vh;
            margin: 10px;
          }

          .coming-soon-title {
            font-size: 28px;
          }

          .coming-soon-description {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="coming-soon-icon">🚀</div>
      <h2 className="coming-soon-title">{title}</h2>
      <p className="coming-soon-description">{description}</p>
      <button
        className="coming-soon-button"
        onClick={() => window.location.href = "/home"}
      >
        Go to Home
      </button>
    </div>
  );
};

export default ComingSoon;
