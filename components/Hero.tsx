
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/satellite/1920/1080')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F] via-transparent to-[#0A192F]"></div>
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
          <span className="text-[#64FFDA]">QSV Calibration Suite</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[#a8b2d1] leading-relaxed">
          The unified, AI-native platform for seamless satellite design, verification, and in-orbit adaptation. From CAD to telemetry, we empower resilient missions for the new space age.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#designforge" className="w-full sm:w-auto px-8 py-3 bg-[#64FFDA] text-[#0A192F] font-semibold rounded-md hover:bg-opacity-90 transition-transform transform hover:scale-105 shadow-lg shadow-[#64FFDA]/20">
            Explore the Suite
          </a>
          <a href="#" className="w-full sm:w-auto px-8 py-3 border border-white/30 text-white font-semibold rounded-md hover:bg-white/10 transition-colors">
            EarthTwin Pro Demos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
