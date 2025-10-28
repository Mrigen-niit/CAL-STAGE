
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DesignForgeSection from './components/DesignForgeSection';
import VerifyLabSection from './components/VerifyLabSection';
import OrbitTuneSection from './components/OrbitTuneSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0A192F] text-[#CCD6F6] font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <div className="space-y-24 md:space-y-32 lg:space-y-40">
          <DesignForgeSection />
          <VerifyLabSection />
          <OrbitTuneSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
