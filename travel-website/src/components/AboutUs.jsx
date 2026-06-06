import { useEffect, useRef, useState } from 'react';

const AboutUs = () => {
  const [visible, setVisible] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-white py-20">
      {/* Title */}
      <h2
        className={`text-center font-black mb-16 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
        style={{
          fontSize: 'clamp(48px, 9vw, 110px)',
          fontFamily: '"Courier New", Courier, monospace',
          letterSpacing: '-1px',
        }}
      >
        About Us
      </h2>

      {/* Outer wrapper — gives space for the overflowing stat cards */}
      <div className="flex justify-center px-16">
        {/* Image container — relative, fixed width */}
        <div
          className={`relative transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ width: '100%', maxWidth: '700px' }}
        >
          {/* Main image */}
          <img
            src="https://images.pexels.com/photos/3889843/pexels-photo-3889843.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Colorful lanterns"
            className="w-full object-cover rounded-2xl"
            style={{ height: '360px' }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/30 rounded-2xl" />

          {/* Play / Pause button — perfectly centered */}
          <button
            onClick={() => setPlayVideo(!playVideo)}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              {playVideo ? (
                <svg className="w-6 h-6 text-sky-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-sky-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </div>
          </button>

          {/* Left stat card — 500K — floats outside left edge */}
          <div
            className={`absolute bg-white rounded-xl shadow-xl px-5 py-4 transition-all duration-700 delay-400 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ left: '-80px', top: '50%', transform: 'translateY(-50%)' }}
          >
            <div className="flex items-start gap-1">
              <span className="font-black text-3xl text-black" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
                500K
              </span>
              <span className="text-sky-500 font-bold text-lg mt-1">+</span>
            </div>
            <p className="text-gray-500 text-xs mt-1">Happy Customers</p>
          </div>

          {/* Right stat card — 150 — floats outside right edge */}
          <div
            className={`absolute bg-white rounded-xl shadow-xl px-5 py-4 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ right: '-70px', bottom: '32px' }}
          >
            <div className="flex items-start gap-1">
              <span className="font-black text-3xl text-black" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
                150
              </span>
              <span className="text-sky-500 font-bold text-lg mt-1">+</span>
            </div>
            <p className="text-gray-500 text-xs mt-1">Partners</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;