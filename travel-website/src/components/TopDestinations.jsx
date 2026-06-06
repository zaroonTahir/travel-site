import { useEffect, useRef, useState } from 'react';

const destinations = [
  {
    id: 1,
    name: 'Beijing',
    country: 'China',
    image: 'https://images.pexels.com/photos/2412603/pexels-photo-2412603.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'Great Wall',
    country: 'China',
    image: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'Fenghuang',
    country: 'China',
    image: 'https://images.pexels.com/photos/3699259/pexels-photo-3699259.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const TopDestinations = () => {
  const [visible, setVisible] = useState(false);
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
    <section id="destinations" ref={sectionRef} className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Search Bar */}
        <div
          className={`flex flex-wrap items-stretch bg-white border border-gray-200 shadow-md mb-12 overflow-hidden max-w-3xl mx-auto transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ borderRadius: 0 }}
        >
          <div className="flex items-center gap-2 px-5 py-3 flex-1 border-r border-gray-200 min-w-[120px]">
            <svg className="w-4 h-4 text-sky-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-400 text-sm">Where To?</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 flex-1 border-r border-gray-200 min-w-[100px]">
            <svg className="w-4 h-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-400 text-sm">Month</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 flex-1 min-w-[120px]">
            <svg className="w-4 h-4 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
            </svg>
            <span className="text-gray-400 text-sm">Travel Type</span>
          </div>
          <button
            className="bg-sky-400 hover:bg-sky-500 text-white px-8 py-3 font-semibold text-sm transition-colors whitespace-nowrap"
            style={{ borderRadius: 0 }}
          >
            Find Now
          </button>
        </div>

        {/* Title */}
        <h2
          className={`text-black font-black text-center mb-10 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            fontSize: 'clamp(40px, 8vw, 96px)',
            fontFamily: '"Courier New", Courier, monospace',
            letterSpacing: '-1px',
          }}
        >
          Top Destinations
        </h2>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {destinations.map((dest, i) => (
            <div
              key={dest.id}
              className={`relative overflow-hidden group cursor-pointer transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${0.3 + i * 0.15}s`,
                height: '300px',
                borderRadius: '12px',
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Label on hover */}
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3
                  className="font-bold text-xl"
                  style={{ fontFamily: '"Courier New", Courier, monospace' }}
                >
                  {dest.name}
                </h3>
                <p className="text-gray-300 text-sm">{dest.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDestinations;