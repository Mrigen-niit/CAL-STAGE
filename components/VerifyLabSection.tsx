
import React, { useState, ReactNode } from 'react';
import { EyeIcon, CheckBadgeIcon, ServerStackIcon, ExclamationTriangleIcon } from './Icons';

type Tab = 'ar' | 'compliance' | 'pipeline';

const VerifyLabSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('ar');

  const tabContent: Record<Tab, { icon: ReactNode, title: string, description: string, image: string }> = {
    ar: {
      icon: <EyeIcon className="w-6 h-6 mr-3" />,
      title: 'AR-Enabled Viewer',
      description: 'Overlay CAD ghosts on physical hardware using mobile or web AR. Scan a QR code on the chassis to get holographic alignment guides and perform sub-pixel checks with projected laser boresight axes.',
      image: 'https://picsum.photos/seed/ar-view/800/600',
    },
    compliance: {
      icon: <CheckBadgeIcon className="w-6 h-6 mr-3" />,
      title: 'Automated Compliance Suite',
      description: 'Use fiducial markers and star trackers to verify sensor pointing with <0.1° error. Our workflow engine sequences tests from vibe table to thermal vac, routing e-sign approvals via DocuSign APIs.',
      image: 'https://picsum.photos/seed/compliance/800/600',
    },
    pipeline: {
      icon: <ServerStackIcon className="w-6 h-6 mr-3" />,
      title: 'Data Pipeline to GeoHub',
      description: 'Stream test captures like benchtop hyperspectral scans directly to GeoHub for fusion with orbital simulations. Preview data quality (SNR >200:1) in EarthTwin Pro before launch.',
      image: 'https://picsum.photos/seed/pipeline/800/600',
    },
  };

  const TabButton: React.FC<{ tabId: Tab, children: ReactNode }> = ({ tabId, children }) => (
    <button
      onClick={() => setActiveTab(tabId)}
      className={`flex-1 p-4 text-sm md:text-base font-semibold border-b-2 transition-colors flex items-center justify-center ${activeTab === tabId ? 'border-[#64FFDA] text-[#64FFDA]' : 'border-transparent text-[#a8b2d1] hover:text-white'}`}
    >
      {children}
    </button>
  );

  return (
    <section id="verifylab" className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-lg font-semibold text-[#64FFDA]">Phase 2: Post-Integration</h2>
        <p className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white sm:text-5xl">VerifyLab Validator</p>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-[#a8b2d1]">The quality gatekeeper, fusing AR overlays with automated audits to validate assembled hardware against digital blueprints.</p>
      </div>

      <div className="bg-[#112240] rounded-lg border border-white/10 shadow-xl">
        <div className="flex border-b border-white/10">
          <TabButton tabId="ar">{tabContent.ar.icon} AR Viewer</TabButton>
          <TabButton tabId="compliance">{tabContent.compliance.icon} Compliance Suite</TabButton>
          <TabButton tabId="pipeline">{tabContent.pipeline.icon} Data Pipeline</TabButton>
        </div>
        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold text-[#E6F1FF] mb-4">{tabContent[activeTab].title}</h3>
            <p className="text-[#a8b2d1] leading-relaxed">{tabContent[activeTab].description}</p>
          </div>
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
            <img src={tabContent[activeTab].image} alt={tabContent[activeTab].title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="mt-16 bg-gradient-to-r from-[#64FFDA]/10 to-transparent p-8 rounded-lg border border-white/10 flex flex-col md:flex-row items-center gap-8">
        <ExclamationTriangleIcon className="w-16 h-16 text-[#64FFDA] flex-shrink-0" />
        <div>
          <h3 className="text-2xl font-bold text-[#E6F1FF]">Unique Twist: AI Anomaly Flagging</h3>
          <p className="text-[#a8b2d1] mt-2">Vision models (YOLOv8) detect issues in AR feeds, like a "5° yaw misalignment on radar gimbal." Risks are scored via Bayesian nets, with suggestions for auto-generated work orders and 3D print files for shims.</p>
        </div>
      </div>
    </section>
  );
};

export default VerifyLabSection;
