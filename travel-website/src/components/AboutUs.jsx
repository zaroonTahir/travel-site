import { useEffect, useRef, useState } from 'react';

const useCounter = (target, duration, active) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);

  return value;
};

const AboutUs = () => {
  const [visible, setVisible] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const sectionRef = useRef(null);

  const customers = useCounter(500, 1600, visible);
  const partners = useCounter(150, 1800, visible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-white py-20 overflow-hidden">

      {/* Title — letter-drop animation */}
      <h2
        className="text-center font-black mb-16"
        style={{
          fontSize: 'clamp(48px, 9vw, 110px)',
          fontFamily: '"Courier New", Courier, monospace',
          letterSpacing: '-1px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(-40px) scale(0.85)',
          transition: 'opacity 0.9s cubic-bezier(.22,1,.36,1), transform 0.9s cubic-bezier(.22,1,.36,1)',
        }}
      >
        About Us
      </h2>

      <div className="flex justify-center px-16">
        <div
          className="relative"
          style={{
            width: '100%',
            maxWidth: '700px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.9)',
            transition: 'opacity 0.9s 0.2s cubic-bezier(.22,1,.36,1), transform 0.9s 0.2s cubic-bezier(.22,1,.36,1)',
          }}
        >
          {/* Image with reveal sweep */}
          <div className="relative overflow-hidden rounded-2xl" style={{ height: '360px' }}>
            <img
              src="https://images.pexels.com/photos/3889843/pexels-photo-3889843.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Colorful lanterns"
              className="w-full h-full object-cover"
              style={{
                transform: visible ? 'scale(1)' : 'scale(1.12)',
                transition: 'transform 1.2s 0.3s cubic-bezier(.22,1,.36,1)',
              }}
              onLoad={() => setImgLoaded(true)}
            />

            {/* Image reveal overlay — slides away */}
            <div
              className="absolute inset-0 bg-white origin-left"
              style={{
                transform: visible ? 'scaleX(0)' : 'scaleX(1)',
                transition: 'transform 0.9s 0.2s cubic-bezier(.86,0,.07,1)',
                transformOrigin: 'right',
              }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30 rounded-2xl" />

            {/* Play / Pause button */}
            <button
              onClick={() => setPlayVideo(!playVideo)}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'scale(1)' : 'scale(0)',
                  transition: 'opacity 0.5s 0.8s, transform 0.5s 0.8s cubic-bezier(.34,1.56,.64,1)',
                }}
              >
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
          </div>

          {/* Left stat card */}
          <div
            className="absolute bg-white rounded-xl shadow-xl px-5 py-4"
            style={{
              left: '-80px',
              top: '50%',
              transform: visible
                ? 'translateY(-50%) translateX(0) scale(1)'
                : 'translateY(-50%) translateX(-60px) scale(0.7)',
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.7s 0.6s cubic-bezier(.34,1.56,.64,1), transform 0.7s 0.6s cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <div className="flex items-start gap-1">
              <span
                className="font-black text-3xl text-black"
                style={{ fontFamily: '"Courier New", Courier, monospace' }}
              >
                {customers}K
              </span>
              <span className="text-sky-500 font-bold text-lg mt-1">+</span>
            </div>
            <p className="text-gray-500 text-xs mt-1">Happy Customers</p>
            {/* Animated underline */}
            <div
              className="h-0.5 bg-sky-400 mt-2 origin-left"
              style={{
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                transition: 'transform 0.6s 1.2s cubic-bezier(.22,1,.36,1)',
              }}
            />
          </div>

          {/* Right stat card */}
          <div
            className="absolute bg-white rounded-xl shadow-xl px-5 py-4"
            style={{
              right: '-70px',
              bottom: '32px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0) scale(1)' : 'translateX(60px) scale(0.7)',
              transition: 'opacity 0.7s 0.75s cubic-bezier(.34,1.56,.64,1), transform 0.7s 0.75s cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <div className="flex items-start gap-1">
              <span
                className="font-black text-3xl text-black"
                style={{ fontFamily: '"Courier New", Courier, monospace' }}
              >
                {partners}
              </span>
              <span className="text-sky-500 font-bold text-lg mt-1">+</span>
            </div>
            <p className="text-gray-500 text-xs mt-1">Partners</p>
            <div
              className="h-0.5 bg-sky-400 mt-2 origin-left"
              style={{
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                transition: 'transform 0.6s 1.35s cubic-bezier(.22,1,.36,1)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;