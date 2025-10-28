
import React, { useState, useEffect } from 'react';
import { SatelliteIcon } from './Icons';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'DesignForge', href: '#designforge' },
    { name: 'VerifyLab', href: '#verifylab' },
    { name: 'OrbitTune', href: '#orbittune' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A192F]/80 backdrop-blur-lg shadow-lg shadow-cyan-500/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-3 text-white hover:text-[#64FFDA] transition-colors">
          <SatelliteIcon className="w-8 h-8" />
          <span className="text-xl font-bold tracking-wider">QSV Suite</span>
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-[#CCD6F6] hover:text-[#64FFDA] transition-colors duration-300">
              <span className="text-[#64FFDA] mr-1">0{index + 1}.</span>{link.name}
            </a>
          ))}
        </nav>
        <a href="#" className="hidden md:inline-block px-4 py-2 border border-[#64FFDA] text-[#64FFDA] rounded-md text-sm font-medium hover:bg-[#64FFDA]/10 transition-colors duration-300">
          Request Demo
        </a>
        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
