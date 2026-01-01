import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {sliderImages, ongoingBatches, upcomingBatches, AttendanceData} from "../../data/data.ts";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const navigate = useNavigate();

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.changedTouches[0].clientX);
    handleSwipe();
  };

  const handleSwipe = () => {
    if (touchStart - touchEnd > 50) {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }
    if (touchEnd - touchStart > 50) {
      setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  // Scroll handlers for batches
  const handleBatchScroll = (direction: 'left' | 'right', type: 'ongoing' | 'upcoming') => {
    const container = document.getElementById(`${type}-batches-scroll`);
    if (container) {
      // Responsive scroll amount based on screen size
      let scrollAmount = 320;
      if (window.innerWidth < 640) {
        scrollAmount = container.offsetWidth - 40; // Show 1.5 cards
      } else if (window.innerWidth < 1024) {
        scrollAmount = 320;
      } else {
        scrollAmount = 400;
      }
      
      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const handleBatchTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleBatchTouchEnd = (e: React.TouchEvent, type: 'ongoing' | 'upcoming') => {
    setTouchEnd(e.changedTouches[0].clientX);
    if (touchStart - touchEnd > 50) {
      handleBatchScroll('right', type);
    }
    if (touchEnd - touchStart > 50) {
      handleBatchScroll('left', type);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* SLIDER */}
        <div className="relative w-full rounded-xl overflow-hidden shadow-lg">
          <div 
            className="relative h-48 sm:h-64 md:h-80 lg:h-96"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img 
              src={sliderImages[currentSlide]} 
              className="w-full h-full object-cover transition-opacity duration-300"
              alt={`Slide ${currentSlide + 1}`}
            />
            
            {/* Navigation Buttons - Hidden on mobile */}
            <button 
              className="hidden sm:flex absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10"
              onClick={prevSlide}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              className="hidden sm:flex absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10"
              onClick={nextSlide}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ONGOING BATCHES */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Ongoing Batches</h2>
            <button 
              onClick={() => navigate('/instructor/course/1', { state: { statusFilter: 'in-progress' } })}
              className="text-blue-900 text-sm sm:text-base underline hover:text-blue-700"
            >
              Explore more
            </button>
          </div>

          {/* Scrollable Container */}
          <div className="relative">
            {/* Left Arrow Button */}
            <button
              onClick={() => handleBatchScroll('left', 'ongoing')}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10 border border-gray-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Scrollable Batches */}
            <div
              id="ongoing-batches-scroll"
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
              onTouchStart={handleBatchTouchStart}
              onTouchEnd={(e) => handleBatchTouchEnd(e, 'ongoing')}
              style={{
                scrollBehavior: 'smooth',
                msOverflowStyle: 'none', // Hide scrollbar for IE and Edge
                scrollbarWidth: 'none', // Hide scrollbar for Firefox
              }}
            >
              <style>{`
                #ongoing-batches-scroll::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              {ongoingBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex-shrink-0 w-[calc(100%-1rem)] xs:w-[calc(100%-1rem)] sm:w-80 md:w-96 snap-center"
                >
                  <div className="relative">
                    <img src={batch.image} className="w-full h-40 sm:h-50 object-cover" alt={batch.title} />
                  </div>
                  <div className="p-4 sm:p-5 space-y-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      batch.mode === "ONLINE" 
                        ? "bg-blue-100 text-blue-800" 
                        : "bg-green-100 text-green-800"
                    }`}>
                      {batch.mode}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{batch.title}</h3>
                    <div className="space-y-1 text-sm">
                      {/* <p className="text-gray-600">Batch Code</p> */}
                      <p className="font-semibold text-gray-900">{batch.batchCode}</p>
                    </div>
                    <div className="space-y-1 text-sm">
                      {/* <p className="text-gray-600">Time</p> */}
                      <p className="font-semibold text-gray-900">{batch.time}</p>
                    </div>
                    <button onClick={() => navigate(`/instructor/course/${batch.id}`, { state: { statusFilter: 'In-progress', batchCode: batch.batchCode } })} className="w-full bg-blue-950 hover:bg-blue-950 text-white py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-colors mt-3">
                      View More
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow Button */}
            <button
              onClick={() => handleBatchScroll('right', 'ongoing')}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10 border border-gray-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Hint */}
          <p className="text-center text-gray-500 text-xs sm:text-sm md:hidden mt-4">Swipe left/right to see more</p>
        </div>

        {/* UPCOMING BATCHES */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Upcoming Batches</h2>
            <button 
              onClick={() => navigate('/instructor/course/1', { state: { statusFilter: 'yet to start' } })}
              className="text-blue-900 text-sm sm:text-base underline hover:text-blue-700"
            >
              Explore more
            </button>
          </div>

          {/* Scrollable Container */}
          <div className="relative">
            {/* Left Arrow Button */}
            <button
              onClick={() => handleBatchScroll('left', 'upcoming')}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10 border border-gray-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Scrollable Batches */}
            <div
              id="upcoming-batches-scroll"
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
              onTouchStart={handleBatchTouchStart}
              onTouchEnd={(e) => handleBatchTouchEnd(e, 'upcoming')}
              style={{
                scrollBehavior: 'smooth',
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
              }}
            >
              <style>{`
                #upcoming-batches-scroll::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              {upcomingBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex-shrink-0 w-[calc(100%-1rem)] xs:w-[calc(100%-1rem)] sm:w-80 md:w-96 snap-center"
                >
                  <div className="relative">
                    <img src={batch.image} className="w-full h-24 sm:h-50 object-cover" alt={batch.title} />
                  </div>
                  
                  <div className="p-4 sm:p-5 space-y-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      batch.mode === "ONLINE" 
                        ? "bg-blue-100 text-blue-800" 
                        : "bg-green-100 text-green-800"
                    }`}>
                      {batch.mode}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{batch.title}</h3>
                    <div className="space-y-1 text-sm">
                      {/* <p className="text-gray-600">Batch Code</p> */}
                      <p className="font-semibold text-gray-900">{batch.batchCode}</p>
                    </div>
                    <div className="space-y-1 text-sm">
                      {/* <p className="text-gray-600">Start Date</p> */}
                      <p className="font-semibold text-gray-900">{batch.date}</p>
                    </div>
                    <button onClick={() => navigate(`/instructor/course/${batch.id}`, { state: { statusFilter: 'Yet to Start', batchCode: batch.batchCode } })} className="w-full bg-blue-950 hover:bg-blue-950 text-white py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base transition-colors mt-3">
                      View More
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow Button */}
            <button
              onClick={() => handleBatchScroll('right', 'upcoming')}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/80 hover:bg-white text-gray-800 w-10 h-10 rounded-full items-center justify-center transition-all shadow-md z-10 border border-gray-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Hint */}
          <p className="text-center text-gray-500 text-xs sm:text-sm md:hidden mt-4">Swipe left/right to see more</p>
        </div>

        {/* ATTENDANCE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Attendance</h2>
          
          <div className="bg-blue-950 rounded-2xl p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="flex-1 text-white space-y-3 sm:space-y-4 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold">{AttendanceData.title}</h3>
                <div className="space-y-1 text-sm sm:text-base">
                  <p className="text-blue-100"></p>
                  <p className="font-semibold">{AttendanceData.batchCode}</p>
                </div>
                <div className="space-y-1 text-sm sm:text-base">
                  <p className="text-blue-100"></p>
                  <p className="font-semibold">{AttendanceData.date}</p>
                </div>
                <button onClick={() => navigate('/instructor/attendance/JAVA')} className="text-white underline hover:text-blue-100 transition-colors text-sm sm:text-base">
                  View More →
                </button>
              </div>
              
              <div className="flex-shrink-0">
                <img 
                  src={AttendanceData.image} 
                  className="w-50 h-50 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-lg shadow-lg" 
                  alt="Attendance" 
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;