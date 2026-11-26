import React, { useState } from 'react';
import { Campus } from '../types';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Building2, 
  ExternalLink, 
  Compass, 
  Check, 
  X,
  Sparkles,
  Maximize2
} from 'lucide-react';

interface CampusExplorerProps {
  campuses: Campus[];
  darkMode: boolean;
  onOpenApplyForCampus: (campusId: string) => void;
}

export const CampusExplorer: React.FC<CampusExplorerProps> = ({
  campuses,
  darkMode,
  onOpenApplyForCampus
}) => {
  const [activeCampus, setActiveCampus] = useState<Campus>(campuses[0]);
  const [virtualTourOpen, setVirtualTourOpen] = useState(false);

  return (
    <section id="campuses-section" className={`py-16 transition-colors font-sans ${
      darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider border border-sky-500/20">
            <Building2 className="w-3.5 h-3.5" /> Nationwide Presence
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            8 State-of-the-Art Tech Campuses Across SA
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Equipped with high-speed fiber internet, Cisco hardware superlabs, AWS cloud sandboxes, and student recreational hubs.
          </p>
        </div>

        {/* Campus Selection Buttons Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 justify-start sm:justify-center scrollbar-none">
          {campuses.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCampus(c)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 border ${
                activeCampus.id === c.id
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20 scale-105'
                  : darkMode
                    ? 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${activeCampus.id === c.id ? 'text-white' : 'text-sky-500'}`} />
              <span>{c.city} ({c.name.split(' ')[0]})</span>
              {c.isMainCampus && (
                <span className="text-[9px] bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded font-extrabold uppercase">
                  Main
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Active Campus Highlight Display Card */}
        <div className="rounded-3xl border overflow-hidden shadow-2xl transition-all grid grid-cols-1 lg:grid-cols-12 glass-card">
          
          {/* Photo & Virtual Tour Trigger Column */}
          <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[440px]">
            <img 
              src={activeCampus.image} 
              alt={activeCampus.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

            <div className="absolute top-4 left-4">
              <span className="bg-slate-950/80 backdrop-blur-md text-sky-300 border border-sky-400/30 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{activeCampus.province} Province</span>
              </span>
            </div>

            {/* Virtual Tour Overlay Trigger Button */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => setVirtualTourOpen(true)}
                className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Compass className="w-4 h-4 animate-spin-slow" />
                <span>Launch Interactive 360° Virtual Tour</span>
              </button>

              <a
                href={`https://maps.google.com/?q=${activeCampus.coordinates.lat},${activeCampus.coordinates.lng}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-bold border border-slate-700/80 backdrop-blur-md flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Google Maps Directions</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Details & Facilities Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-extrabold font-serif leading-tight">
                  {activeCampus.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  <span>{activeCampus.address}</span>
                </p>
              </div>

              {/* Direct Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs py-2 border-y border-slate-200 dark:border-slate-800">
                <a href={`tel:${activeCampus.phone}`} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium">
                  <Phone className="w-3.5 h-3.5 text-sky-500" />
                  <span>{activeCampus.phone}</span>
                </a>
                <a href={`mailto:${activeCampus.email}`} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-sky-500 font-medium truncate">
                  <Mail className="w-3.5 h-3.5 text-sky-500" />
                  <span className="truncate">{activeCampus.email}</span>
                </a>
              </div>

              {/* Campus Facilities Checklist */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Campus Facilities & Infrastructure
                </h4>

                <div className="space-y-2">
                  {activeCampus.facilities.map((facility) => (
                    <div key={facility} className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply for this campus CTA */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => onOpenApplyForCampus(activeCampus.id)}
                className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Select {activeCampus.city} Campus in Application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Virtual Tour Modal Simulator */}
      {virtualTourOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl h-[80vh] rounded-3xl overflow-hidden bg-slate-900 text-white border border-slate-800 flex flex-col justify-between">
            
            {/* Modal Header Bar */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-sky-400 animate-spin-slow" />
                <div>
                  <h3 className="text-sm font-bold">{activeCampus.name} — 360° Virtual Tour</h3>
                  <p className="text-[10px] text-slate-400">Interactive 3D View of Labs, Lecture Halls & Student Lounges</p>
                </div>
              </div>

              <button
                onClick={() => setVirtualTourOpen(false)}
                className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated 360 Virtual Tour View Canvas */}
            <div className="relative flex-1 bg-slate-950 flex items-center justify-center overflow-hidden">
              <img 
                src={activeCampus.image}
                alt="360 Tour View"
                className="w-full h-full object-cover opacity-60 scale-110 blur-[1px] animate-pulse"
              />
              <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950" />

              <div className="absolute text-center space-y-4 p-6 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-3xl max-w-md shadow-2xl">
                <div className="w-12 h-12 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto border border-sky-400/40 animate-bounce">
                  <Maximize2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Interactive 3D Panorama Loaded</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Explore the Cisco CCNA Hardware Superlabs, Auditorium, and Student Lounges at {activeCampus.name}.
                  </p>
                </div>

                <div className="pt-2 flex justify-center gap-2 text-xs">
                  <span className="px-3 py-1 bg-slate-800 rounded-lg text-sky-300 border border-slate-700">📍 Cisco Superlab</span>
                  <span className="px-3 py-1 bg-slate-800 rounded-lg text-sky-300 border border-slate-700">📍 Moot Courtroom</span>
                  <span className="px-3 py-1 bg-slate-800 rounded-lg text-sky-300 border border-slate-700">📍 Auditorium</span>
                </div>
              </div>
            </div>

            {/* Footer Control Bar */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Use mouse or touch to rotate 360° panorama</span>
              <button
                onClick={() => setVirtualTourOpen(false)}
                className="px-4 py-1.5 bg-blue-600 text-white font-bold rounded-lg"
              >
                Exit Virtual Tour
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
