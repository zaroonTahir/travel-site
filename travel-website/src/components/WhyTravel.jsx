import { useEffect, useRef, useState } from 'react';

const tutors = [
  {
    id: 1,
    name: 'James Wilson',
    role: 'Tour Expert',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Travel Guide',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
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
  },
  {
    id: 5,
    name: 'Yuki Tanaka',
    role: 'Cultural Expert',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
];

const StarRating = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 fill-current ${i < count ? 'text-yellow-400' : 'text-gray-200'}`}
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
  const sectionRef = useRef(null);

  const sideTutors = tutors.filter((t) => !t.isMain);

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
    <section ref={sectionRef} className="bg-white py-20 px-6 overflow-hidden">
      {/* Title — centered */}
      <div className="text-center mb-10">
        <p
          className={`text-gray-500 text-lg font-light mb-1 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Why Travel With
        </p>
        <h2
          className={`font-black transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            fontSize: 'clamp(50px, 10vw, 120px)',
            fontFamily: '"Courier New", Courier, monospace',
            letterSpacing: '-2px',
          }}
        >
          Tutors?
        </h2>
      </div>

      {/* Main layout — everything centered via flex */}
      <div className="flex flex-col items-center relative">

        {/* Watermark name behind main person */}
        <div
          className="absolute inset-0 flex items-start justify-center pt-10 pointer-events-none select-none overflow-hidden"
          style={{ zIndex: 0 }}
        >
          <span
            className="text-gray-100 font-black whitespace-nowrap"
            style={{
              fontSize: 'clamp(40px, 9vw, 110px)',
              fontFamily: '"Courier New", Courier, monospace',
            }}
          >
            {activeTutor.name}
          </span>
        </div>

        {/* Center row: left avatars + main person + right avatars */}
        <div className="relative z-10 flex items-center justify-center gap-10 w-full max-w-4xl">

          {/* Left 2 avatars */}
          <div className="hidden md:flex flex-col gap-5 items-center">
            {sideTutors.slice(0, 2).map((tutor) => (
              <button
                key={tutor.id}
                onClick={() => setActiveTutor(tutor)}
                className={`rounded-full overflow-hidden border-2 transition-all duration-300 hover:scale-110 ${
                  activeTutor.id === tutor.id
                    ? 'border-sky-400 w-16 h-16'
                    : 'border-gray-200 w-14 h-14'
                }`}
              >
                <img src={tutor.image} alt={tutor.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main person — centered */}
          <div className="flex flex-col items-center">
            {/* Role label */}
            <p className="text-gray-400 text-sm mb-3 self-start ml-2">• {activeTutor.role}</p>

            {/* Portrait */}
            <img
              src={activeTutor.image}
              alt={activeTutor.name}
              className="rounded-2xl shadow-2xl object-cover object-top"
              style={{ width: '220px', height: '280px' }}
            />

            {/* Info card */}
            <div className="mt-5 bg-white border border-gray-100 shadow-lg rounded-2xl px-5 py-4 max-w-xs text-center">
              <p className="text-sm font-semibold text-gray-800">
                {activeTutor.name}{' '}
                <span className="text-sky-400 font-normal text-xs">• {activeTutor.role}</span>
              </p>
              <div className="flex justify-center my-2">
                <StarRating count={activeTutor.stars || 4} />
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                {activeTutor.quote ||
                  '"Crafting unique travel experiences just for you. Expert in uncovering hidden gems and cultural encounters."'}
              </p>
            </div>
          </div>

          {/* Right 2 avatars */}
          <div className="hidden md:flex flex-col gap-5 items-center">
            {sideTutors.slice(2, 4).map((tutor) => (
              <button
                key={tutor.id}
                onClick={() => setActiveTutor(tutor)}
                className={`rounded-full overflow-hidden border-2 transition-all duration-300 hover:scale-110 ${
                  activeTutor.id === tutor.id
                    ? 'border-sky-400 w-16 h-16'
                    : 'border-gray-200 w-14 h-14'
                }`}
              >
                <img src={tutor.image} alt={tutor.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Mobile avatars row */}
        <div className="flex md:hidden justify-center gap-4 mt-8 z-10">
          {sideTutors.map((tutor) => (
            <button
              key={tutor.id}
              onClick={() => setActiveTutor(tutor)}
              className={`rounded-full overflow-hidden border-2 transition-all ${
                activeTutor.id === tutor.id ? 'border-sky-400 w-14 h-14' : 'border-gray-200 w-11 h-11'
              }`}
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