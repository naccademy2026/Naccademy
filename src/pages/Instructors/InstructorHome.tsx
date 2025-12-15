import React from "react";
import {
  sliderImages,
  ongoingBatches,
  upcomingBatches,
  AttendanceData,
} from "../../data/data";

const Home = () => {
  return (
    <>

      {/* ================= SLIDER ================= */}
      <div className="slider">
        {sliderImages.map((img, index) => (
          <img key={index} src={img} className="slide-img" />
        ))}
      </div>

      {/* ================= ONGOING BATCHES ================= */}
      <div className="section-batches"></div>
      <div className="section-header">
        <h2>Ongoing Batches</h2>
        <span className="explore">Explore more</span>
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
            <p className="batch-label">Batch Code</p>
            <p className="batch-value">{batch.time}</p>

            <button className="view-btn">View More</button>
          </div>
        ))}
      </div>

      {/* ================= UPCOMING BATCHES ================= */}
      <div className="section-header">
        <h2>Upcoming Batches</h2>
        <span className="explore">Explore more</span>
      </div>

      <div className="cards-row">
        {upcomingBatches.map((batch) => (
          <div key={batch.id} className="batch-card">
            <img src={batch.image} className="batch-img" />

            <span className="tag tag-offline">{batch.mode}</span>

            <h3 className="batch-title">{batch.title}</h3>
            <p className="batch-label">Batch Code</p>
            <p className="batch-value">{batch.date}</p>

            <button className="view-btn">View More</button>
          </div>
        ))}
      </div>

      {/* ================= ATTENDANCE ================= */}
      <h2 className="attendance-title">Attendance</h2>

      <div className="attendance-box">
        <div>
          <h3 className="att-heading">{AttendanceData.title}</h3>
          <p className="att-label">{AttendanceData.batchCode}</p>
          <p className="att-value">{AttendanceData.date}</p>
          <button className="attendance-btn">View More →</button>
        </div>

        <img src={AttendanceData.image} className="attendance-img" />
      </div>

      {/* ============ INLINE CSS ============ */}
      <style>{`        
/* PAGE SHOULD BE CLEAN WHITE */
body, .home {
  background: #f3f4f6!important;
}

/* SLIDER */
.slider {
  width: 100%;
  max-width: 1047px;
  height: 321px;
  border-radius: 12px;
  overflow-x: auto;
  display: flex;
  scroll-snap-type: x mandatory;
  margin: 30px auto; /* centers slider without grey container */
}

.slide-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  flex-shrink: 0;
  scroll-snap-align: center;
  border-radius: 12px;
}

/* SECTION HEADER */
.section-header {
  max-width: 1047px;
  margin: 25px auto 10px auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.explore {
  color: #0A2A6B;
  font-size: 14px;
  cursor: pointer;
}

/* CARD ROW */
.cards-row {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  max-width: 1047px;
  margin: 0 auto; /* Centers it, removes background block effect */
  padding-bottom: 10px;
}

/* CARD */
.batch-card {
  min-width: 260px;
  height: 412px;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1); /* only card shadow */
}

.batch-img {
  width: 240px;
  height: 165px;
  border-radius: 8px;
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
}

.tag-offline {
  background: #DFF6DD;
  color: #147A00;
}

.batch-title {
  margin-top: 10px;
  font-weight: 600;
}

.batch-label {
  color: #666;
  font-size: 14px;
}

.batch-value {
  font-weight: 600;
}

.view-btn {
  width: 208px;
  height: 40px;
  background: #0A2A6B;
  color: white;
  border: none;
  border-radius: 100px;
  cursor: pointer;
  margin-top: 12px;
}

/* ATTENDANCE */
.attendance-title {
  max-width: 1047px;
  margin: 30px auto 10px auto;
}

.attendance-box {
  width: 100%;
  max-width: 1047px;
  margin: 0 auto;
  background: #0A2A6B;
  color: white;
  border-radius: 14px;
  padding: 24px;
  height: 180px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.attendance-img {
  height: 140px;
  object-fit: contain;
}

.att-heading {
  font-size: 18px;
  font-weight: 600;
}

.att-label {
  margin-top: 8px;
  font-size: 14px;
}

.att-value {
  font-size: 14px;
  font-weight: 600;
}

.attendance-btn {
  margin-top: 10px;
  background: transparent;
  border: none;
  color: white;
  text-decoration: underline;
  cursor: pointer;
  font-size: 14px;
}
      `}</style>
    </>
  );
};

export default Home;
