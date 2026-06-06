import { useEffect, useRef, useState } from 'react';

const ChinaSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="china"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex flex-col"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80"
          alt="China Temple"
          className="w-full h-full object-cover"
        />
        {/* Fog/mist overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Navbar area - white bg */}
      <div className="relative z-10 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-orbitron text-black font-bold text-2xl tracking-widest">
            TR<span className="relative inline-block">
              <span className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center text-black">A</span>
              <span className="opacity-0">A</span>
            </span>VEL
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sky-500 text-sm">Home</a>
            <a href="#" className="text-gray-700 text-sm hover:text-black">Login</a>
            <a href="#" className="text-gray-700 text-sm hover:text-black">Sign Up</a>
            <button className="flex flex-col gap-1 ml-4">
              <span className="block w-5 h-0.5 bg-gray-700"></span>
              <span className="block w-5 h-0.5 bg-gray-700"></span>
              <span className="block w-5 h-0.5 bg-gray-700"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pt-4">
        {/* Welcome to text */}
        <p
          className={`text-black font-light text-lg tracking-[0.3em] uppercase mb-2 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          WELCOME TO
        </p>

        {/* CHINA large text */}
        <h1
          className={`font-orbitron text-black font-black tracking-widest transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{ fontSize: 'clamp(60px, 14vw, 180px)' }}
        >
          CHINA
        </h1>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-1 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-black/30 flex items-start justify-center pt-2">
            <div className="w-1 h-3 bg-black/50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChinaSection;
