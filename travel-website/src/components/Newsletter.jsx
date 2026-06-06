import { useEffect, useRef, useState } from 'react';

const Newsletter = () => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden flex flex-col items-center justify-center"
      style={{ minHeight: 500 }}
    >
      {/* Background image with scale reveal */}
      <div
        className="absolute inset-0"
        style={{
          transform: visible ? 'scale(1)' : 'scale(1.1)',
          transition: 'transform 1.4s cubic-bezier(.22,1,.36,1)',
        }}
      >
        <img
          src="https://images.pexels.com/photos/6435268/pexels-photo-6435268.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Gyeongbokgung Palace autumn lake"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 22%, rgba(255,255,255,0) 45%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.18) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center px-6 pt-16 pb-20">

        <p
          className="text-gray-700 text-base tracking-wide mb-1"
          style={{
            fontWeight: 400,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s 0.1s, transform 0.6s 0.1s cubic-bezier(.22,1,.36,1)',
          }}
        >
          Subscribe Our
        </p>

        {/* Big title — split letter animation */}
        <div
          className="mb-16 overflow-hidden"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.1s 0.2s',
          }}
        >
          {'Newsletter'.split('').map((letter, i) => (
            <span
              key={i}
              className="inline-block font-black text-gray-900"
              style={{
                fontSize: 'clamp(52px, 10vw, 110px)',
                fontFamily: '"Courier New", Courier, monospace',
                letterSpacing: '-1px',
                display: 'inline-block',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(80px)',
                transition: `opacity 0.6s ${0.25 + i * 0.04}s, transform 0.6s ${0.25 + i * 0.04}s cubic-bezier(.22,1,.36,1)`,
              }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubscribe}
          className="flex items-stretch"
          style={{
            width: '100%',
            maxWidth: 420,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
            transition: 'opacity 0.7s 0.6s, transform 0.7s 0.6s cubic-bezier(.22,1,.36,1)',
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Enter your email"
            className="flex-1 bg-white text-gray-700 placeholder-gray-400 px-5 py-3 text-sm border border-gray-200 border-r-0 focus:outline-none"
            style={{
              borderRadius: 0,
              borderColor: focused ? '#38bdf8' : '#e5e7eb',
              boxShadow: focused ? '0 0 0 3px rgba(56,189,248,0.15)' : 'none',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
            required
          />
          <button
            type="submit"
            className="text-white font-semibold px-7 py-3 text-sm whitespace-nowrap overflow-hidden relative"
            style={{
              borderRadius: 0,
              background: subscribed ? '#22c55e' : '#38bdf8',
              transition: 'background 0.4s',
            }}
          >
            <span
              className="inline-block"
              style={{
                transform: subscribed ? 'translateY(-100%)' : 'translateY(0)',
                opacity: subscribed ? 0 : 1,
                transition: 'transform 0.3s, opacity 0.3s',
                position: subscribed ? 'absolute' : 'relative',
              }}
            >
              Subscribe
            </span>
            <span
              className="inline-block"
              style={{
                transform: subscribed ? 'translateY(0)' : 'translateY(100%)',
                opacity: subscribed ? 1 : 0,
                transition: 'transform 0.3s, opacity 0.3s',
                position: subscribed ? 'relative' : 'absolute',
              }}
            >
              ✓ Done!
            </span>
          </button>
        </form>

        {/* Decorative line */}
        <div
          className="mt-8 h-px bg-gray-300 origin-center"
          style={{
            width: '120px',
            transform: visible ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 0.8s 0.9s cubic-bezier(.22,1,.36,1)',
          }}
        />
      </div>
    </section>
  );
};

export default Newsletter;