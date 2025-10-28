
import React, { ReactNode } from 'react';
import { GlobeAltIcon, AdjustmentsHorizontalIcon, HeartIcon, ArrowUpTrayIcon, ArrowPathIcon } from './Icons';

interface DashboardWidgetProps {
    icon: ReactNode;
    title: string;
    value: string;
    change?: string;
    changeType?: 'positive' | 'negative';
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({ icon, title, value, change, changeType }) => (
    <div className="bg-[#112240] p-5 rounded-lg border border-white/10 transform transition-transform hover:-translate-y-1">
        <div className="flex items-center text-[#a8b2d1] text-sm mb-3">
            {icon}
            <span className="ml-2">{title}</span>
        </div>
        <div className="flex items-baseline space-x-2">
            <p className="text-3xl font-bold text-white">{value}</p>
            {change && (
                <span className={`text-sm font-semibold ${changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
                    {change}
                </span>
            )}
        </div>
    </div>
);

const OrbitTuneSection: React.FC = () => {
    return (
        <section id="orbittune" className="container mx-auto px-6 py-16">
            <div className="text-center mb-12">
                <h2 className="text-lg font-semibold text-[#64FFDA]">Phase 3: In-Orbit</h2>
                <p className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white sm:text-5xl">OrbitTune Console</p>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-[#a8b2d1]">The capstone for lifelong operations, evolving from passive monitoring to proactive autonomy to extend mission life by 20-50%.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                <DashboardWidget icon={<GlobeAltIcon className="w-5 h-5"/>} title="Attitude Drift" value="<0.05°/hr" change="-12%" changeType="positive" />
                <DashboardWidget icon={<AdjustmentsHorizontalIcon className="w-5 h-5"/>} title="Sensor Accuracy" value="<1 arcsec" change="+8%" changeType="positive" />
                <DashboardWidget icon={<HeartIcon className="w-5 h-5"/>} title="Panel Efficiency" value="98.2%" change="+20%" changeType="positive" />
                <DashboardWidget icon={<ArrowUpTrayIcon className="w-5 h-5"/>} title="OTA Pushes" value="3/week" />
            </div>

            <div className="bg-cover bg-center rounded-lg p-8 md:p-12 border border-white/10 shadow-2xl" style={{ backgroundImage: "url('https://picsum.photos/seed/earth-twin/1200/600')" }}>
                <div className="bg-[#0A192F]/70 backdrop-blur-md p-8 rounded-lg max-w-2xl">
                    <div className="flex items-center gap-4 mb-4">
                        <ArrowPathIcon className="w-10 h-10 text-[#64FFDA]"/>
                        <div>
                            <h3 className="text-2xl font-bold text-[#E6F1FF]">Unique Twist: Twin-Sync Integration</h3>
                        </div>
                    </div>
                    <p className="text-[#a8b2d1]">A bi-directional link with EarthTwin Pro. Uplink orbital data to mirror the satellite in a virtual Earth, run closed-loop "what-if" simulations, and then downlink tuned parameters. Pivot from EO to relay during comms blackouts with validated confidence.</p>
                     <p className="mt-4 text-sm text-[#64FFDA] font-mono">
                        [ Uplink Telemetry... OK ]<br/>
                        [ Twin-Sync Active... OK ]<br/>
                        [ Simulating Wildfire IR Profile... ]<br/>
                        [ Validation Complete: 99.7% Accuracy ]<br/>
                        [ Downlinking New Parameters... OK ]
                    </p>
                </div>
            </div>
        </section>
    );
};

export default OrbitTuneSection;
