import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="font-orbitron text-white font-bold text-2xl tracking-widest">
          TR<span className="text-white">A</span>VEL
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sky-400 text-sm hover:text-white transition-colors">
            Home
          </a>
          <a href="#destinations" className="text-gray-300 text-sm hover:text-white transition-colors">
            Login
          </a>
          <a href="#about" className="text-gray-300 text-sm hover:text-white transition-colors">
            Sign Up
          </a>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1 ml-4 cursor-pointer"
          >
            <span className="block w-5 h-0.5 bg-gray-300"></span>
            <span className="block w-5 h-0.5 bg-gray-300"></span>
            <span className="block w-5 h-0.5 bg-gray-300"></span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-md px-6 py-4 flex flex-col gap-4">
          <a href="#home" className="text-sky-400 text-sm">Home</a>
          <a href="#destinations" className="text-gray-300 text-sm">Login</a>
          <a href="#about" className="text-gray-300 text-sm">Sign Up</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
