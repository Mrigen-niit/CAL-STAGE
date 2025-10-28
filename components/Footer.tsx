
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A192F] border-t border-white/10 mt-20">
      <div className="container mx-auto px-6 py-8 text-center text-[#a8b2d1]">
        <p className="text-sm">&copy; {new Date().getFullYear()} QSV Calibration Suite. All Rights Reserved.</p>
        <p className="text-xs mt-2">Empowering Resilient Missions for a Connected Planet.</p>
      </div>
    </footer>
  );
};

export default Footer;
