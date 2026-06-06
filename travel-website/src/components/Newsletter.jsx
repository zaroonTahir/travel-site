import { useEffect, useRef, useState } from 'react';

const Newsletter = () => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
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
      {/* Background Image — Gyeongbokgung Palace autumn pavilion lake reflection (Pexels, free) */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6435268/pexels-photo-6435268.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Gyeongbokgung Palace autumn lake"
          className="w-full h-full object-cover object-center"
        />
        {/* Top white fade matching screenshot */}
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
          className={`text-gray-700 text-base tracking-wide mb-1 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ fontWeight: 400 }}
        >
          Subscribe Our
        </p>

        <h2
          className={`text-gray-900 font-black leading-none mb-16 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            fontSize: 'clamp(52px, 10vw, 110px)',
            fontFamily: '"Courier New", Courier, monospace',
            letterSpacing: '-1px',
          }}
        >
          Newsletter
        </h2>

        {/* Flat rectangle form — no border-radius */}
        <form
          onSubmit={handleSubscribe}
          className={`flex items-stretch transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ width: '100%', maxWidth: 420 }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 bg-white text-gray-700 placeholder-gray-400 px-5 py-3 text-sm border border-gray-200 border-r-0 focus:outline-none focus:border-sky-400"
            style={{ borderRadius: 0 }}
            required
          />
          <button
            type="submit"
            className="bg-sky-400 hover:bg-sky-500 text-white font-semibold px-7 py-3 text-sm transition-colors whitespace-nowrap"
            style={{ borderRadius: 0 }}
          >
            {subscribed ? '✓ Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;