import { useEffect, useRef, useState } from 'react';

const partnersList = [
  { name: 'PSF & YARN', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg> },
  { name: 'RESUMIZE', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></svg> },
  { name: 'KORIDOOR', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg> },
  { name: 'Smoking', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M12 2a5 5 0 015 5v3H7V7a5 5 0 015-5z"/><path d="M4 14h16v6H4z"/></svg> },
  { name: 'VIRTUEBIZZ', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
  { name: 'ADS DOT', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
  { name: 'SoulSync', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 8v4l3 3"/></svg> },
];

const PartnerLogo = ({ partner }) => (
  <div className="flex items-center gap-2.5 px-8 py-2 cursor-pointer whitespace-nowrap group">
    <span className="text-gray-300 group-hover:text-sky-400 transition-colors duration-300 group-hover:scale-110 inline-block transition-transform">
      {partner.icon}
    </span>
    <span
      className="font-bold text-gray-300 group-hover:text-gray-700 text-sm tracking-widest uppercase transition-colors duration-300"
      style={{ fontFamily: '"Courier New", Courier, monospace' }}
    >
      {partner.name}
    </span>
  </div>
);

const Divider = () => (
  <span className="text-gray-200 text-lg select-none">|</span>
);

const MarqueeRow = ({ direction = 'left', speed = 35, visible, delay = 0 }) => {
  const items = [...partnersList, ...partnersList, ...partnersList, ...partnersList];
  const animClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div
      className="overflow-hidden border-t border-gray-100 py-1"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : direction === 'left' ? 'translateX(-60px)' : 'translateX(60px)',
        transition: `opacity 0.8s ${delay}s, transform 0.8s ${delay}s cubic-bezier(.22,1,.36,1)`,
      }}
    >
      <div
        className={animClass}
        style={{ display: 'flex', width: 'max-content', animationDuration: `${speed}s` }}
      >
        {items.map((partner, i) => (
          <span key={i} className="flex items-center">
            <PartnerLogo partner={partner} />
            <Divider />
          </span>
        ))}
      </div>
    </div>
  );
};

const Partners = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 overflow-hidden">
      {/* Title */}
      <h2
        className="font-black text-center mb-14"
        style={{
          fontSize: 'clamp(40px, 8vw, 100px)',
          fontFamily: '"Courier New", Courier, monospace',
          letterSpacing: '-1px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)',
        }}
      >
        Our Partners
      </h2>

      <MarqueeRow direction="left"  speed={40} visible={visible} delay={0.2} />
      <MarqueeRow direction="right" speed={32} visible={visible} delay={0.35} />
      <MarqueeRow direction="left"  speed={45} visible={visible} delay={0.5} />
    </section>
  );
};

export default Partners;