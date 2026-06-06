import { useEffect, useRef, useState } from 'react';

const destinations = [
  {
    id: 1,
    name: 'Beijing',
    country: 'China',
    image: 'https://images.pexels.com/photos/2412603/pexels-photo-2412603.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Imperial Wonder',
  },
  {
    id: 2,
    name: 'Great Wall',
    country: 'China',
    image: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Historic Marvel',
  },
  {
    id: 3,
    name: 'Fenghuang',
    country: 'China',
    image: 'https://images.pexels.com/photos/3699259/pexels-photo-3699259.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Ancient Town',
  },
];

const TopDestinations = () => {
  const [visible, setVisible] = useState(false);
  const [shimmer, setShimmer] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setShimmer(true), 600);
        }
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" ref={sectionRef} className="bg-white py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Search Bar — slides in from top */}
        <div
          className="flex flex-wrap items-stretch bg-white border border-gray-200 shadow-md mb-12 overflow-hidden max-w-3xl mx-auto"
          style={{
            borderRadius: 0,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(-40px)',
            transition: 'opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1)',
          }}
        >
          {[
            { icon: <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />, fill: true, label: 'Where To?' },
            { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />, fill: false, label: 'Month' },
            { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />, fill: false, label: 'Travel Type' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 py-3 flex-1 border-r border-gray-200 min-w-[100px] group cursor-pointer hover:bg-sky-50 transition-colors duration-200"
            >
              <svg
                className="w-4 h-4 text-sky-400 flex-shrink-0 group-hover:scale-125 transition-transform duration-200"
                fill={item.fill ? 'currentColor' : 'none'}
                stroke={item.fill ? 'none' : 'currentColor'}
                viewBox="0 0 24 24"
              >
                {item.icon}
              </svg>
              <span className="text-gray-400 text-sm group-hover:text-gray-600 transition-colors duration-200">{item.label}</span>
            </div>
          ))}
          <button
            className="bg-sky-400 hover:bg-sky-500 text-white px-8 py-3 font-semibold text-sm transition-all duration-200 whitespace-nowrap hover:shadow-lg hover:shadow-sky-200 active:scale-95"
            style={{ borderRadius: 0 }}
          >
            Find Now
          </button>
        </div>

        {/* Title with shimmer sweep */}
        <h2
          className={`text-black font-black text-center mb-10 ${shimmer ? 'shimmer-text active' : ''}`}
          style={{
            fontSize: 'clamp(40px, 8vw, 96px)',
            fontFamily: '"Courier New", Courier, monospace',
            letterSpacing: '-1px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s 0.2s, transform 0.8s 0.2s cubic-bezier(.22,1,.36,1)',
          }}
        >
          Top Destinations
        </h2>

        {/* Cards — stagger + card-flip animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {destinations.map((dest, i) => (
            <div
              key={dest.id}
              className="relative overflow-hidden group cursor-pointer"
              style={{
                height: '300px',
                borderRadius: '12px',
                opacity: visible ? 1 : 0,
                transform: visible
                  ? 'translateY(0) perspective(600px) rotateY(0deg)'
                  : 'translateY(60px) perspective(600px) rotateY(-20deg)',
                transition: `opacity 0.8s ${0.35 + i * 0.18}s cubic-bezier(.22,1,.36,1), transform 0.8s ${0.35 + i * 0.18}s cubic-bezier(.22,1,.36,1)`,
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Always-visible tag */}
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 text-sky-500 text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm
                  opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {dest.tag}
                </span>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Bottom label */}
              <div className="absolute bottom-4 left-4 text-white translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <h3
                  className="font-bold text-xl"
                  style={{ fontFamily: '"Courier New", Courier, monospace' }}
                >
                  {dest.name}
                </h3>
                <p className="text-gray-300 text-sm">{dest.country}</p>
              </div>

              {/* Corner arrow */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-400 delay-75">
                <div className="w-8 h-8 rounded-full bg-sky-400/90 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white -rotate-45" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 7l-10 10M7 7h10v10" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDestinations;