import { useEffect, useRef, useState } from 'react';

const Footer = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const columns = [
    {
      title: null,
      isBrand: true,
    },
    {
      title: 'Company',
      links: ['About', 'Careers', 'Mobile'],
    },
    {
      title: 'Contact',
      links: ['Help/FAQ', 'Press', 'Affiliates'],
    },
    {
      title: 'More',
      links: ['Airlinefees', 'Airline', 'Low fare tips'],
      hasSocial: true,
    },
  ];

  return (
    <footer ref={sectionRef} className="relative text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Underwater ocean"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center top' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 45%, rgba(0,0,10,0.7) 70%, rgba(0,0,10,0.92) 100%)',
          }}
        />
      </div>

      <div style={{ height: '260px' }} />

      {/* Footer content */}
      <div className="relative z-10 px-8 pb-6 pt-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">

            {/* Brand column */}
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.7s 0s, transform 0.7s 0s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <div
                className="font-black text-2xl tracking-widest mb-3"
                style={{ fontFamily: 'monospace', letterSpacing: '4px' }}
              >
                TR<span
                  className="inline-block border border-white text-sm px-0.5 mx-0.5 align-middle"
                  style={{ lineHeight: '1.2' }}
                >A</span>VEL
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">
                Book your trip in minute, get full<br />
                Control for much longer.
              </p>
            </div>

            {/* Company */}
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.7s 0.12s, transform 0.7s 0.12s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <h4 className="text-white font-semibold text-sm mb-3">Company</h4>
              <ul className="space-y-2">
                {['About', 'Careers', 'Mobile'].map((item, i) => (
                  <li key={item}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-16px)',
                      transition: `opacity 0.5s ${0.3 + i * 0.07}s, transform 0.5s ${0.3 + i * 0.07}s`,
                    }}
                  >
                    <a href="#" className="text-gray-400 text-xs hover:text-white transition-colors group flex items-center gap-1">
                      <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200 text-sky-400">›</span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.7s 0.24s, transform 0.7s 0.24s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <h4 className="text-white font-semibold text-sm mb-3">Contact</h4>
              <ul className="space-y-2">
                {['Help/FAQ', 'Press', 'Affiliates'].map((item, i) => (
                  <li key={item}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-16px)',
                      transition: `opacity 0.5s ${0.45 + i * 0.07}s, transform 0.5s ${0.45 + i * 0.07}s`,
                    }}
                  >
                    <a href="#" className="text-gray-400 text-xs hover:text-white transition-colors group flex items-center gap-1">
                      <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200 text-sky-400">›</span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* More + Social + App */}
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.7s 0.36s, transform 0.7s 0.36s cubic-bezier(.22,1,.36,1)',
              }}
            >
              <h4 className="text-white font-semibold text-sm mb-3">More</h4>
              <ul className="space-y-2 mb-5">
                {['Airlinefees', 'Airline', 'Low fare tips'].map((item, i) => (
                  <li key={item}
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-16px)',
                      transition: `opacity 0.5s ${0.6 + i * 0.07}s, transform 0.5s ${0.6 + i * 0.07}s`,
                    }}
                  >
                    <a href="#" className="text-gray-400 text-xs hover:text-white transition-colors group flex items-center gap-1">
                      <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200 text-sky-400">›</span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social icons */}
              <div className="flex gap-2 mb-4">
                {[
                  { label: 'f' },
                  { svg: <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
                  { svg: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg> },
                ].map((s, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-7 h-7 border border-gray-500 flex items-center justify-center hover:border-sky-400 hover:text-sky-400 transition-all duration-200 text-gray-400 text-xs font-bold hover:scale-110"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'scale(1)' : 'scale(0)',
                      transition: `opacity 0.4s ${0.8 + i * 0.08}s, transform 0.4s ${0.8 + i * 0.08}s cubic-bezier(.34,1.56,.64,1), border-color 0.2s, color 0.2s`,
                    }}
                  >
                    {s.label || s.svg}
                  </a>
                ))}
              </div>

              <p className="text-white font-semibold text-xs mb-2">Discover our app</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  {
                    icon: <svg className="w-4 h-4 text-white flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.47C3.67 23.8 4.3 23.8 4.8 23.48L16.2 12.07 12.83 8.7 3.18 23.47zM20.29 10.44L17.5 8.83 13.73 12.07 17.5 15.3l2.82-1.64c.8-.47.8-1.76-.03-2.23zM2.23 1.33C2.08 1.56 2 1.84 2 2.15V21.85c0 .31.08.59.23.82l.1.09 10.97-10.97v-.26L2.33 1.24l-.1.09zM12.83 15.43L4.8.59C4.3.27 3.67.27 3.18.6L12.83 15.43z"/></svg>,
                    label1: 'GET IT ON',
                    label2: 'Google Play',
                  },
                  {
                    icon: <svg className="w-4 h-4 text-white flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>,
                    label1: 'Available on the',
                    label2: 'App Store',
                  },
                ].map((app, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-center gap-1.5 bg-gray-900 border border-gray-700 hover:border-sky-400 rounded px-2 py-1.5 transition-all duration-200 hover:scale-105"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateY(0)' : 'translateY(16px)',
                      transition: `opacity 0.5s ${0.95 + i * 0.1}s, transform 0.5s ${0.95 + i * 0.1}s, border-color 0.2s`,
                    }}
                  >
                    {app.icon}
                    <div>
                      <p className="text-gray-400 leading-none" style={{ fontSize: '9px' }}>{app.label1}</p>
                      <p className="text-white font-semibold leading-none" style={{ fontSize: '10px' }}>{app.label2}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="border-t border-gray-700 pt-4 text-center"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s 1.1s',
            }}
          >
            <p className="text-gray-500 text-xs">All rights reserved@travel.co</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;