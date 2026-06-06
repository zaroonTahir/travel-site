import { useEffect, useRef, useState, useMemo } from 'react';

// Stable stars — generated once outside component
const generateStars = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.7 + 0.2,
    duration: 2 + Math.random() * 4,
    delay: Math.random() * 5,
  }));

const STARS = generateStars(220);

const SHOOTING = [
  { top: 18, left: 8,  angle: -38, delay: 0 },
  { top: 32, left: 62, angle: -42, delay: 2.4 },
  { top: 14, left: 38, angle: -35, delay: 4.1 },
  { top: 55, left: 78, angle: -40, delay: 1.2 },
  { top: 22, left: 50, angle: -36, delay: 3.5 },
];

const Hero = () => {
  const wrapperRef  = useRef(null); // the tall scroll container
  const stickyRef   = useRef(null); // the sticky viewport
  const earthRef    = useRef(null);

  // scroll progress 0 → 1 across the three "pages"
  const [progress, setProgress] = useState(0);
  const [loaded,   setLoaded]   = useState(false);

  useEffect(() => { setLoaded(true); }, []);

  /* ── scroll tracking ── */
  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const { top, height } = wrapperRef.current.getBoundingClientRect();
      const scrollable = height - window.innerHeight;
      const p = Math.max(0, Math.min(1, -top / scrollable));
      setProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── mouse parallax on globe ── */
  useEffect(() => {
    const onMove = (e) => {
      if (!earthRef.current || !stickyRef.current) return;
      const r = stickyRef.current.getBoundingClientRect();
      const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -6;
      const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  6;
      earthRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ── derived animation values ──
  // Phase A: 0 → 0.45  →  hero  →  hero with China pin
  // Phase B: 0.45 → 1  →  transition to China temple scene

  const phaseA = Math.min(1, progress / 0.45);          // 0-1 within first half
  const phaseB = Math.max(0, (progress - 0.45) / 0.55); // 0-1 within second half

  // Globe scale: normal → slightly zoomed at end of phase A → zoom into temple during B
  const globeScale =
    phaseB > 0
      ? 1.05 + phaseB * 6       // explode-zoom during transition
      : 1 + phaseA * 0.05;      // gentle zoom during phase A

  // Space scene opacity: fades out during phaseB
  const spaceOpacity = phaseB > 0.3 ? 1 - (phaseB - 0.3) / 0.7 : 1;

  // China label on the globe: appears mid phase A
  const chinaPinOpacity = phaseA > 0.5 ? (phaseA - 0.5) / 0.5 : 0;

  // Temple scene opacity: fades IN during phaseB
  const templeOpacity = phaseB > 0.2 ? (phaseB - 0.2) / 0.8 : 0;
  const templeScale   = 1.04 - phaseB * 0.04; // subtle zoom-out parallax

  // CHINA text in temple: appears late in phaseB
  const chinaTitleOpacity = phaseB > 0.6 ? (phaseB - 0.6) / 0.4 : 0;
  const chinaTitleY       = (1 - chinaTitleOpacity) * -30;

  // WORLD letters spread apart as globe grows
  const letterSpread = phaseA * 20 + phaseB * 60; // px extra margin

  return (
    /* Tall container = 3 viewport heights of scroll travel */
    <div ref={wrapperRef} style={{ height: '300vh' }} id="home">

      {/* ── sticky viewport ── */}
      <div
        ref={stickyRef}
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: '100vh' }}
      >

        {/* ══════════════ SPACE SCENE ══════════════ */}
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: spaceOpacity, transition: 'none' }}
        >
          {/* Stars */}
          {STARS.map(s => (
            <div
              key={s.id}
              className="absolute rounded-full bg-white"
              style={{
                left: `${s.x}%`, top: `${s.y}%`,
                width: `${s.size}px`, height: `${s.size}px`,
                opacity: s.opacity,
                animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
              }}
            />
          ))}

          {/* Shooting stars */}
          {SHOOTING.map((s, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                top: `${s.top}%`, left: `${s.left}%`,
                width: '60px', height: '2px',
                background: 'linear-gradient(to right, rgba(255,255,255,0.9), transparent)',
                transform: `rotate(${s.angle}deg)`,
                animation: `shooting-star 3.5s linear ${s.delay}s infinite`,
              }}
            />
          ))}

          {/* Cyan glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="rounded-full bg-cyan-400/20 blur-3xl"
              style={{
                width:  `${400 + phaseA * 80}px`,
                height: `${400 + phaseA * 80}px`,
              }}
            />
          </div>

          {/* ── WORLD text ── */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex items-center justify-center w-full px-4 select-none">
              <span
                className="font-orbitron text-white font-black"
                style={{
                  fontSize: 'clamp(72px, 11vw, 170px)',
                  marginRight: `${letterSpread}px`,
                  opacity: loaded ? 1 : 0,
                  transition: 'opacity 0.8s',
                }}
              >
                W
              </span>
              {/* globe placeholder space */}
              <div style={{ width: 'clamp(260px, 30vw, 450px)', flexShrink: 0 }} />
              <span
                className="font-orbitron text-white font-black"
                style={{
                  fontSize: 'clamp(72px, 11vw, 170px)',
                  marginLeft: `${letterSpread}px`,
                  opacity: loaded ? 1 : 0,
                  transition: 'opacity 0.8s 0.2s',
                }}
              >
                RLD
              </span>
            </div>
          </div>

          {/* ── Globe ── */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div
              ref={earthRef}
              style={{
                width:  'clamp(260px, 30vw, 450px)',
                height: 'clamp(260px, 30vw, 450px)',
                transform: `scale(${globeScale})`,
                opacity: loaded ? 1 : 0,
                transition: 'opacity 1s',
                willChange: 'transform',
              }}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/1200px-The_Earth_seen_from_Apollo_17.jpg"
                alt="Earth"
                className="w-full h-full object-cover rounded-full animate-float"
                style={{
                  boxShadow: '0 0 80px rgba(6,182,212,0.65), 0 0 160px rgba(6,182,212,0.2)',
                }}
              />

              {/* China pin on globe */}
              <div
                className="absolute"
                style={{
                  top: '28%', left: '44%',
                  opacity: chinaPinOpacity,
                  transform: 'translate(-50%,-50%)',
                  transition: 'none',
                  pointerEvents: 'none',
                }}
              >
                <div className="bg-white/95 text-black text-xs font-semibold px-3 py-1 rounded shadow-lg whitespace-nowrap">
                  China
                </div>
                <div className="w-px h-3 bg-white/80 mx-auto" />
              </div>
            </div>
          </div>

          {/* ── "Explore the" label ── */}
          <div
            className="absolute"
            style={{
              left: '5%', top: '50%',
              transform: 'translateY(-50%)',
              opacity: loaded ? spaceOpacity : 0,
              transition: 'opacity 0.8s 0.5s',
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-px bg-orange-400" />
              <span
                className="text-white tracking-widest uppercase"
                style={{ fontSize: phaseA > 0.5 ? '0.9rem' : '0.8rem', fontWeight: 300 }}
              >
                {phaseA > 0.5 ? 'Explore the' : 'EXPLORE THE'}
              </span>
            </div>
          </div>

          {/* Scroll hint */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
            style={{ opacity: progress < 0.1 ? 1 : 0, transition: 'opacity 0.4s' }}
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
              <div className="w-1 h-3 bg-white/50 rounded-full" />
            </div>
          </div>
        </div>

        {/* ══════════════ CHINA TEMPLE SCENE ══════════════ */}
        <div
          className="absolute inset-0"
          style={{ opacity: templeOpacity, transition: 'none', pointerEvents: templeOpacity > 0.5 ? 'auto' : 'none' }}
        >
          {/* Temple background */}
          <div
            className="absolute inset-0"
            style={{
              transform: `scale(${templeScale})`,
              transformOrigin: 'center center',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1600&q=80"
              alt="China Temple"
              className="w-full h-full object-cover"
            />
            {/* mist overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent" />
          </div>

          {/* Navbar on temple scene */}
          <div className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
              <div className="font-orbitron text-black font-bold text-2xl tracking-widest">TRAVEL</div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#home" className="text-sky-500 text-sm">Home</a>
                <a href="#" className="text-gray-700 text-sm hover:text-black">Login</a>
                <a href="#" className="text-gray-700 text-sm hover:text-black">Sign Up</a>
                <button className="flex flex-col gap-1 ml-2">
                  <span className="block w-5 h-px bg-gray-700" />
                  <span className="block w-5 h-px bg-gray-700" />
                  <span className="block w-5 h-px bg-gray-700" />
                </button>
              </div>
            </div>
          </div>

          {/* WELCOME TO + CHINA */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center z-10 pt-16"
            style={{ pointerEvents: 'none' }}
          >
            <p
              className="font-light tracking-[0.35em] text-black uppercase mb-0 text-base"
              style={{
                opacity: chinaTitleOpacity,
                transform: `translateY(${chinaTitleY}px)`,
                transition: 'none',
              }}
            >
              WELCOME TO
            </p>
            <h1
              className="font-orbitron font-black text-black tracking-widest leading-none"
              style={{
                fontSize: 'clamp(60px, 13vw, 175px)',
                opacity: chinaTitleOpacity,
                transform: `translateY(${chinaTitleY * 1.2}px)`,
                transition: 'none',
              }}
            >
              CHINA
            </h1>
          </div>

          {/* Scroll hint on temple */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
            style={{ opacity: progress > 0.9 ? 1 : 0, transition: 'opacity 0.4s' }}
          >
            <div className="w-8 h-12 rounded-full border-2 border-black/25 flex items-start justify-center pt-2">
              <div className="w-1 h-3 bg-black/40 rounded-full" />
            </div>
          </div>
        </div>

        {/* ══════════════ Fixed Navbar (space) ══════════════ */}
        <div
          className="absolute top-0 left-0 right-0 z-50"
          style={{ opacity: spaceOpacity, transition: 'none', pointerEvents: spaceOpacity > 0.5 ? 'auto' : 'none' }}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="font-orbitron text-white font-bold text-2xl tracking-widest">TRAVEL</div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sky-400 text-sm">Home</a>
              <a href="#" className="text-gray-300 text-sm hover:text-white">Login</a>
              <a href="#" className="text-gray-300 text-sm hover:text-white">Sign Up</a>
              <button className="flex flex-col gap-1 ml-2">
                <span className="block w-5 h-px bg-gray-300" />
                <span className="block w-5 h-px bg-gray-300" />
                <span className="block w-5 h-px bg-gray-300" />
              </button>
            </div>
          </div>
        </div>

      </div>{/* end sticky */}
    </div>
  );
};

export default Hero;
