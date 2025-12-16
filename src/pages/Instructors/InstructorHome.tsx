import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  sliderImages,
  ongoingBatches,
  upcomingBatches,
  AttendanceData,
} from "../../data/data";

const Hoome = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStart - touchEnd > 50) {
      // Swiped left - next slide
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }
    if (touchEnd - touchStart > 50) {
      // Swiped right - previous slide
      setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };
  return (
    <div className = "instructor-container">
      {/* ================= SLIDER (1047 x 321) ================= */}
      <div className="slider-container">
        <div 
          className="slider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img 
            src={sliderImages[currentSlide]} 
            className="slide-img" 
            alt={`Slide ${currentSlide + 1}`}
          />
        </div>
        
        {/* Navigation Buttons */}
        <button className="slider-btn slider-btn-prev" onClick={prevSlide}>❮</button>
        <button className="slider-btn slider-btn-next" onClick={nextSlide}>❯</button>

        {/* Slide Indicators */}
        <div className="slider-indicators">
          {sliderImages.map((_, index) => (
            <div
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* ================= ONGOING BATCHES (1047 x 503) ================= */}
      <div className="section-container">
        <div className="section-header">
          <h2><b>Ongoing Batches</b></h2>
          <span 
            className="explore" 
            onClick={() => navigate('/instructor/courses', { state: { statusFilter: 'In-progress' } })}
            style={{ cursor: 'pointer' }}
          >
            <u>Explore more</u>
          </span>
        </div>

        <div className="cards-row">
          {ongoingBatches.map((batch) => (
            <div key={batch.id} className="batch-card">
              <img src={batch.image} className="batch-img" />

              <span
                className={
                  batch.mode === "ONLINE"
                    ? "tag tag-online"
                    : "tag tag-offline"
                }
              >
                {batch.mode}
              </span>

              <h3 className="batch-title">{batch.title}</h3>
              <p className="batch-label" style={{ marginTop: "8px", marginLeft: "50px" }}></p>
              <p className="batch-value" >{batch.batchCode}</p>
              <p className="batch-label" style={{ marginTop: "8px" }}></p>
              <p className="batch-value" >{batch.time}</p>

              <button className="view-btn">View More</button>
            </div>
          ))}
        </div>
      </div>

      {/* ================= UPCOMING BATCHES (1407 x 503) ================= */}
      <div className="section-container">
        <div className="section-header">
          <h2><b>Upcoming Batches</b></h2>
          <span 
            className="explore" 
            onClick={() => navigate('/instructor/courses', { state: { statusFilter: 'Yet to Start' } })}
            style={{ cursor: 'pointer' }}
          >
            <u>Explore more</u>
          </span>
        </div>

        <div className="cards-row">
          {upcomingBatches.map((batch) => (
            <div key={batch.id} className="batch-card">
              <img src={batch.image} className="batch-img" />

              <span className="tag tag-offline">{batch.mode}</span>

              <h3 className="batch-title">{batch.title}</h3>
              <p className="batch-label"></p>
              <p className="batch-value">{batch.batchCode}</p>
              <p className="batch-label" style={{ marginTop: "8px" }}></p>
              <p className="batch-value">{batch.date}</p>

              <button className="view-btn">View More</button>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ATTENDANCE (1047 x 503) ================= */}
      <div className="attendance-container">
        <h2 className="attendance-title"><b>Attendance</b></h2>

        <div className="attendance-box">
          <div>
            <h3 className="att-heading">{AttendanceData.title}</h3>
            <p className="att-label">{AttendanceData.batchCode}</p>
            <p className="att-value">{AttendanceData.date}</p>
            <button className="attendance-btn">View More →</button>
          </div>

          <img src={AttendanceData.image} className="attendance-img" />
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style>{`
        /* NO PAGE BACKGROUND */
        // body {
        //   background: transparent;
        // }

        /* SLIDER */
        .slider-container {
          width: 1165px;
          margin: 0 auto 30px auto;
          margin-left: 4px;
          position: relative;
        }

        .slider {
          height: 321px;
          display: flex;
          overflow: hidden;
          border-radius: 12px;
          position: relative;
        }

        .slide-img {
          width: 100%;
          height: 100%;
          margin-bottom:100px;
          object-fit: cover;
          flex-shrink: 0;
          border-radius: 12px;
          transition: opacity 0.3s ease-in-out;
        }

        /* Navigation Buttons */
        .slider-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.7);
          border: none;
          color: #000;
          font-size: 24px;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          z-index: 10;
        }

        .slider-btn:hover {
          background: rgba(255, 255, 255, 0.9);
        }

        .slider-btn-prev {
          left: 15px;
        }

        .slider-btn-next {
          right: 15px;
        }

        /* Slide Indicators */
        .slider-indicators {
          position: absolute;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 10;
        }

        .indicator {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .indicator.active {
          background: rgba(255, 255, 255, 1);
        }

        .indicator:hover {
          background: rgba(255, 255, 255, 0.8);
        }

        /* SECTION CONTAINER */
        .section-container {
          max-width: 1165px;
          height: 503px;
          margin: 30px auto;
          margin-left:4px;
          padding:24px;
          border-radius: 8px;
          background:#FFFFFF;
          border: 1px solid #E1E1E1;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .explore {
          color: #0A2A6B;
          font-size: 14px;
          cursor: pointer;
        }

        /* CARDS */
        .cards-row {
          display: flex;
          gap: 20px;
          overflow-x:0;
        }
        .instructor-container{
          background:#f9fafb;
          margin: 0;
          padding: 40px;
        }

        .batch-card {
          width: 450px;
          height: 412px;
          background: #fff;
          border-radius: 20px;
          padding-bottom: 20px;
          color: #000000;
          gap:5px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        .batch-img {
          width: 238px;
          height: 165px;
          border-radius: 20px;
          margin-top:11px;
          margin-left:11px;
          gap:10px;
          object-fit: cover;
        }

        .tag {
          padding: 4px 10px;
          font-size: 12px;
          border-radius: 20px;
          margin-top: 10px;
          display: inline-block;
        }

        .tag-online {
          background: #D7E6FF;
          color: #0044AA;
          margin-left:30px;
        }

        .tag-offline {
          background: #DFF6DD;
          color: #147A00;
          margin-left:30px;
        }

        .batch-title {
          margin-top: 10px;
          font-weight: 600;
          color: #000000;
          font-size: 16px;
          margin-bottom: 8px;
          margin-left:30px;
          font-size:20px;
        }

        .batch-label {
          color: #6b7280;
          font-size: 12px;
          font-weight: 500;
          margin: 0;
          margin-top: 8px;
        }

        .batch-value {
          font-weight: 600;
          color: #000000;
          font-size: 14px;
          margin: 0;
          margin-left:30px;
        }

        .view-btn {
          width: 208px;
          height: 40px;
          background: #0A2A6B;
          color: white;
          gap:40px;
          font-size:18px;
          border: none;
          border-radius: 100px;
          cursor: pointer;
          margin-top: 12px;
          margin-left:30px;
          margin-right:-0px;
        }

        /* ATTENDANCE */
        .attendance-container {
          max-width: 1165px;
          height: 276px;
          margin: 30px auto;
          margin-left:4px;
          padding:24px;
          border-radius: 8px;
          background:#FFFFFF;
          border: 1px solid #E1E1E1;
        }

        .attendance-title {
          margin-bottom: 12px;
          overflow: hidden;
        }

        .attendance-box {
          background: #0A2A6B;
          color: white;
          border-radius: 14px;
          padding: 24px;
          width:1110xpx;
          height: 189px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .attendance-img {
          height: 186px;
          width:188px;
        }

        .attendance-btn {
          background: transparent;
          border: none;
          color: white;
          text-decoration: underline;
          cursor: pointer;
        }

        /* MODALS */

      `}</style>
    </div>
  );
};

export default Hoome;
