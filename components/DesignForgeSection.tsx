
import React, { useState, ReactNode } from 'react';
import { generateSatelliteConfig } from '../services/geminiService';
import { CubeIcon, CpuChipIcon, MagnifyingGlassIcon, UsersIcon, SparklesIcon, RocketLaunchIcon } from './Icons';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-[#112240] p-6 rounded-lg border border-transparent hover:border-[#64FFDA]/30 transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
    <div className="flex items-center space-x-4 mb-4">
      <div className="text-[#64FFDA]">{icon}</div>
      <h3 className="text-xl font-bold text-[#E6F1FF]">{title}</h3>
    </div>
    <p className="text-[#a8b2d1] text-sm leading-relaxed">{description}</p>
  </div>
);

interface MetricsDisplayProps {
    value: string;
    label: string;
    icon: ReactNode;
}

const MetricsDisplay: React.FC<MetricsDisplayProps> = ({ value, label, icon }) => (
    <div className="bg-[#112240]/50 p-4 rounded-lg text-center backdrop-blur-sm border border-white/10">
        <div className="text-[#64FFDA] mx-auto mb-2 w-8 h-8">{icon}</div>
        <div className="text-3xl font-bold text-white">{value}</div>
        <div className="text-xs text-[#a8b2d1] uppercase tracking-wider">{label}</div>
    </div>
);

const DesignForgeSection: React.FC = () => {
  const [prompt, setPrompt] = useState('Optimize a 3U EO CubeSat for equatorial orbit at 500km, add deployable solar sail for 20% power boost.');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError('');
    setAiResponse('');
    try {
      const response = await generateSatelliteConfig(prompt);
      setAiResponse(response);
    } catch (err) {
      setError('Failed to get response from AI. Please check your API key and try again.');
      console.error(err);
    }
    setIsLoading(false);
  };

  const features = [
    { icon: <CubeIcon className="w-8 h-8" />, title: '3D CAD Importer', description: 'Drag-and-drop STEP/IGES/OBJ files to auto-assemble your bus and payloads with AI-powered semantic segmentation.' },
    { icon: <CpuChipIcon className="w-8 h-8" />, title: 'AI-Driven Optimization', description: 'Genetic algorithms evolve 1,000+ configurations in minutes, balancing mass, FOV, and thermal constraints.' },
    { icon: <MagnifyingGlassIcon className="w-8 h-8" />, title: 'Interference Scanner', description: 'Real-time clash detection for RF, thermal, and structural loads with color-coded alerts and AR previews.' },
    { icon: <UsersIcon className="w-8 h-8" />, title: 'Collaboration Mode', description: 'WebSocket-powered multiplayer with Git-like versioning and auto-generated integration sheets.' },
  ];

  return (
    <section id="designforge" className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-lg font-semibold text-[#64FFDA]">Phase 1: Pre-Integration</h2>
        <p className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white sm:text-5xl">DesignForge Sandbox</p>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-[#a8b2d1]">The cloud-based ideation hub that transforms static CAD into dynamic, AI-optimized assemblies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {features.map(feature => <FeatureCard key={feature.title} {...feature} />)}
      </div>
      
      <div className="bg-[#112240] rounded-lg p-8 border border-white/10 shadow-2xl mb-16">
        <div className="flex items-start md:items-center flex-col md:flex-row gap-4 mb-6">
            <SparklesIcon className="w-10 h-10 text-[#64FFDA] flex-shrink-0"/>
            <div>
                <h3 className="text-2xl font-bold text-[#E6F1FF]">Unique Twist: AI Sandbox Mode</h3>
                <p className="text-[#a8b2d1]">Generate satellite configurations from natural language. Type a prompt and let our generative AI suggest modifications.</p>
            </div>
        </div>
        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Design a 6U satellite for arctic ice monitoring..."
            className="w-full p-3 bg-[#0A192F] border border-white/20 rounded-md focus:ring-2 focus:ring-[#64FFDA] focus:outline-none transition-colors"
            rows={3}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-2 bg-[#64FFDA] text-[#0A192F] font-semibold rounded-md hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 text-[#0A192F]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : <CpuChipIcon className="w-5 h-5"/>}
            <span>{isLoading ? 'Generating...' : 'Generate Configuration'}</span>
          </button>
        </div>
        {error && <p className="mt-4 text-red-400">{error}</p>}
        {aiResponse && (
          <div className="mt-6 p-4 bg-[#0A192F] border border-white/10 rounded-md">
            <h4 className="font-semibold text-[#64FFDA] mb-2">AI Generated Configuration:</h4>
            <pre className="text-sm text-[#CCD6F6] whitespace-pre-wrap font-sans">{aiResponse}</pre>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <MetricsDisplay value="30%" label="Faster Design Cycles" icon={<RocketLaunchIcon className="w-full h-full" />} />
          <MetricsDisplay value="15%" label="Reduction in Design Errors" icon={<SparklesIcon className="w-full h-full" />} />
      </div>

    </section>
  );
};

export default DesignForgeSection;
