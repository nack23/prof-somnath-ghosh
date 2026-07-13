import React, { useState, useRef, useEffect } from "react";

// Images live in public/gallery/ — add/remove filenames here as needed
const galleryImages = [
  "pic1.webp",
  "pic2.webp",
  "pic3.webp",
  "pic4.webp",
  "pic5.webp",
  "pic6.webp",
  "pic7.webp",
  "pic8.webp",
];

const AUTO_SLIDE_INTERVAL = 3000; // ms

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const intervalRef = useRef(null);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide effect
  useEffect(() => {
    if (isPaused || galleryImages.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(intervalRef.current);
  }, [isPaused]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
  };

  return (
    // Same purple background as Home, so the two sections flow into each other
    <div id="gallery" className="w-full bg-[#E8E2FF] pt-4 md:pt-6 pb-16 md:pb-24">
      {/* Same container width/padding as Home so everything lines up */}
      <div className="max-w-5xl mx-auto px-5 md:px-12">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 text-center md:text-left">
          Gallery
        </h2>
        <div className="mt-2 mb-8 h-[3px] w-16 bg-[#7c3aed] mx-auto md:mx-0"></div>

        {galleryImages.length === 0 ? (
          <p className="text-stone-500 text-center md:text-left">
            No images found in gallery folder.
          </p>
        ) : (
          <div
            className="relative w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >

            {/* SLIDE WINDOW — capped height so it never blows up full-screen */}
            <div
              className="overflow-hidden rounded-2xl shadow-lg bg-white"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {galleryImages.map((img, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 aspect-[4/3] sm:aspect-[16/9] max-h-[260px] sm:max-h-[380px] md:max-h-[460px]"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}gallery/${img}`}
                      alt={`Gallery image ${index + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* PREV BUTTON */}
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 rounded-full w-8 h-8 sm:w-11 sm:h-11 flex items-center justify-center shadow-md transition-colors"
            >
              <span className="text-lg sm:text-xl">‹</span>
            </button>

            {/* NEXT BUTTON */}
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-stone-900 rounded-full w-8 h-8 sm:w-11 sm:h-11 flex items-center justify-center shadow-md transition-colors"
            >
              <span className="text-lg sm:text-xl">›</span>
            </button>

            {/* DOTS */}
            <div className="flex justify-center gap-2 mt-5">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === current
                      ? "w-6 bg-[#7c3aed]"
                      : "w-2.5 bg-stone-300 hover:bg-stone-400"
                  }`}
                ></button>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}