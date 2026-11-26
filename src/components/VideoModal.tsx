import React from 'react';
import { X, Play, Film } from 'lucide-react';

interface VideoModalProps {
  darkMode: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ darkMode, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 text-white shadow-2xl">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-sky-400" />
            <h3 className="text-sm font-bold">Richfield Campus Life & Innovation Tour</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-800"><X className="w-5 h-5 text-slate-400" /></button>
        </div>

        {/* Video Player Canvas */}
        <div className="relative aspect-video bg-slate-950 flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
            alt="Campus Video Thumbnail"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />

          <div className="absolute text-center space-y-4 p-6 bg-slate-950/80 backdrop-blur-md rounded-3xl border border-slate-800 max-w-md">
            <div className="w-14 h-14 rounded-full bg-sky-500 text-slate-950 flex items-center justify-center mx-auto shadow-xl cursor-pointer hover:scale-110 transition-transform">
              <Play className="w-7 h-7 fill-current ml-1" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Experience Richfield Higher Education</h4>
              <p className="text-xs text-slate-300 mt-1">
                Explore our Cisco CCNA Hardware Superlabs, Moot Courtrooms, and AWS Cloud Innovation Centers across South Africa.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800 text-right">
          <button onClick={onClose} className="px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl">
            Close Video
          </button>
        </div>
      </div>
    </div>
  );
};
