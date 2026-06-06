import { useEffect, useRef, useState, useCallback } from 'react';

const tutors = [
  {
    id: 1,
    name: 'James Wilson',
    role: 'Tour Expert',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    stars: 4,
    quote: '"Expert in planning unforgettable group adventures across Asia and Europe. Always finding the hidden gems."',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Travel Guide',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    stars: 5,
    quote: '"Passionate about cultural immersion. I connect travelers with locals for truly authentic experiences."',
  },
  {
    id: 3,
    name: 'Darlene Robertson',
    role: 'Tour Expert',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
    isMain: true,
    quote: '"Crafting unique travel experiences just for you. Expert in uncovering hidden gems and cultural encounters. Let\'s turn your travel dreams into unforgettable memories."',
    stars: 4,
  },
  {
    id: 4,
    name: 'Mike Torres',
    role: 'Adventure Guide',
    image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    stars: 4,
    quote: '"Specialist in extreme adventure tours. From the Himalayas to the Amazon — I\'ve got you covered."',
  },
  {
    id: 5,
    name: 'Yuki Tanaka',
    role: 'Cultural Expert',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    stars: 5,
    quote: '"Bridging cultures through travel. My tours blend ancient traditions with modern exploration."',
  },
];

const StarRating = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 fill-current transition-all duration-300 ${i < count ? 'text-yellow-400 scale-110' : 'text-gray-200'}`}
        style={{ transitionDelay: `${i * 60}ms` }}
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const WhyTravel = () => {
  const [visible, setVisible] = useState(false);
  const [activeTutor, setActiveTutor] = useState(tutors[2]);
  const [changing, setChanging] = useState(false);
  const sectionRef = useRef(null);

  const sideTutors = tutors.filter((t) => !t.isMain);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSelectTutor = useCallback((tutor) => {
    if (tutor.id === activeTutor.id) return;
    setChanging(true);
    setTimeout(() => {
      setActiveTutor(tutor);
      setChanging(false);
    }, 250);
  }, [activeTutor.id]);

  return (
    <section ref={sectionRef} className="bg-white py-20 px-6 overflow-hidden">
      {/* Title */}
      <div className="text-center mb-10">
        <p
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s, transform 0.6s cubic-bezier(.22,1,.36,1)',
          }}
          className="text-gray-500 text-lg font-light mb-1"
        >
          Why Travel With
        </p>
        <h2
          style={{
            fontSize: 'clamp(50px, 10vw, 120px)',
            fontFamily: '"Courier New", Courier, monospace',
            letterSpacing: '-2px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0) scale(1)' : 'translateY(36px) scale(0.9)',
            transition: 'opacity 0.8s 0.15s cubic-bezier(.22,1,.36,1), transform 0.8s 0.15s cubic-bezier(.22,1,.36,1)',
          }}
          className="font-black"
        >
          Tutors?
        </h2>
      </div>

      <div className="flex flex-col items-center relative">

        {/* Animated watermark name */}
        <div
          className="absolute inset-0 flex items-start justify-center pt-10 pointer-events-none select-none overflow-hidden"
          style={{ zIndex: 0 }}
        >
          <span
            className="text-gray-100 font-black whitespace-nowrap"
            style={{
              fontSize: 'clamp(40px, 9vw, 110px)',
              fontFamily: '"Courier New", Courier, monospace',
              opacity: visible ? (changing ? 0 : 1) : 0,
              transform: changing ? 'translateY(-20px)' : 'translateY(0)',
              transition: 'opacity 0.25s, transform 0.25s',
            }}
          >
            {activeTutor.name}
          </span>
        </div>

        {/* Main row */}
        <div className="relative z-10 flex items-center justify-center gap-10 w-full max-w-4xl">

          {/* Left avatars */}
          <div className="hidden md:flex flex-col gap-5 items-center">
            {sideTutors.slice(0, 2).map((tutor, i) => (
              <button
                key={tutor.id}
                onClick={() => handleSelectTutor(tutor)}
                className="rounded-full overflow-hidden border-2 transition-all duration-400 hover:scale-110"
                style={{
                  borderColor: activeTutor.id === tutor.id ? '#38bdf8' : '#e5e7eb',
                  width: activeTutor.id === tutor.id ? '64px' : '56px',
                  height: activeTutor.id === tutor.id ? '64px' : '56px',
                  boxShadow: activeTutor.id === tutor.id ? '0 0 0 4px rgba(56,189,248,0.2)' : 'none',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(-20deg)',
                  transition: `opacity 0.6s ${0.4 + i * 0.15}s, transform 0.6s ${0.4 + i * 0.15}s cubic-bezier(.34,1.56,.64,1), border-color 0.3s, width 0.3s, height 0.3s, box-shadow 0.3s`,
                }}
              >
                <img src={tutor.image} alt={tutor.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main person */}
          <div className="flex flex-col items-center">
            <p
              className="text-gray-400 text-sm mb-3 self-start ml-2"
              style={{
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.5s 0.3s',
              }}
            >
              • {activeTutor.role}
            </p>

            {/* Portrait with transition */}
            <div
              className="rounded-2xl shadow-2xl overflow-hidden"
              style={{
                width: '220px',
                height: '280px',
                opacity: changing ? 0 : (visible ? 1 : 0),
                transform: changing ? 'scale(0.9) translateY(10px)' : (visible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(30px)'),
                transition: changing
                  ? 'opacity 0.25s, transform 0.25s'
                  : 'opacity 0.7s 0.25s cubic-bezier(.22,1,.36,1), transform 0.7s 0.25s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <img
                src={activeTutor.image}
                alt={activeTutor.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Info card */}
            <div
              className="mt-5 bg-white border border-gray-100 shadow-lg rounded-2xl px-5 py-4 max-w-xs text-center"
              style={{
                opacity: changing ? 0 : (visible ? 1 : 0),
                transform: changing ? 'translateY(12px)' : (visible ? 'translateY(0)' : 'translateY(24px)'),
                transition: changing
                  ? 'opacity 0.2s, transform 0.2s'
                  : 'opacity 0.7s 0.4s, transform 0.7s 0.4s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <p className="text-sm font-semibold text-gray-800">
                {activeTutor.name}{' '}
                <span className="text-sky-400 font-normal text-xs">• {activeTutor.role}</span>
              </p>
              <div className="flex justify-center my-2">
                <StarRating count={activeTutor.stars || 4} />
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                {activeTutor.quote}
              </p>
            </div>
          </div>

          {/* Right avatars */}
          <div className="hidden md:flex flex-col gap-5 items-center">
            {sideTutors.slice(2, 4).map((tutor, i) => (
              <button
                key={tutor.id}
                onClick={() => handleSelectTutor(tutor)}
                className="rounded-full overflow-hidden border-2 transition-all duration-400 hover:scale-110"
                style={{
                  borderColor: activeTutor.id === tutor.id ? '#38bdf8' : '#e5e7eb',
                  width: activeTutor.id === tutor.id ? '64px' : '56px',
                  height: activeTutor.id === tutor.id ? '64px' : '56px',
                  boxShadow: activeTutor.id === tutor.id ? '0 0 0 4px rgba(56,189,248,0.2)' : 'none',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(20deg)',
                  transition: `opacity 0.6s ${0.55 + i * 0.15}s, transform 0.6s ${0.55 + i * 0.15}s cubic-bezier(.34,1.56,.64,1), border-color 0.3s, width 0.3s, height 0.3s, box-shadow 0.3s`,
                }}
              >
                <img src={tutor.image} alt={tutor.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Mobile row */}
        <div className="flex md:hidden justify-center gap-4 mt-8 z-10">
          {sideTutors.map((tutor, i) => (
            <button
              key={tutor.id}
              onClick={() => handleSelectTutor(tutor)}
              className="rounded-full overflow-hidden border-2 transition-all"
              style={{
                borderColor: activeTutor.id === tutor.id ? '#38bdf8' : '#e5e7eb',
                width: activeTutor.id === tutor.id ? '56px' : '44px',
                height: activeTutor.id === tutor.id ? '56px' : '44px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'scale(1)' : 'scale(0)',
                transition: `opacity 0.5s ${0.4 + i * 0.08}s, transform 0.5s ${0.4 + i * 0.08}s cubic-bezier(.34,1.56,.64,1), border-color 0.3s, width 0.3s, height 0.3s`,
              }}
            >
              <img src={tutor.image} alt={tutor.name} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyTravel;