import React, { useState, useEffect } from 'react';
import { Programme, Campus, FAQItem } from '../types';
import { Search, X, BookOpen, MapPin, HelpCircle, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  programmes: Programme[];
  campuses: Campus[];
  faqs: FAQItem[];
  darkMode: boolean;
  onClose: () => void;
  onSelectProgramme: (progId: string) => void;
  onSelectCampus: (campusId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  programmes,
  campuses,
  faqs,
  darkMode,
  onClose,
  onSelectProgramme,
  onSelectCampus
}) => {
  const [query, setQuery] = useState('');

  const filteredProgs = programmes.filter(
    (p) => p.title.toLowerCase().includes(query.toLowerCase()) || p.shortDescription.toLowerCase().includes(query.toLowerCase())
  );

  const filteredCamps = campuses.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.city.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFaqs = faqs.filter(
    (f) => f.question.toLowerCase().includes(query.toLowerCase()) || f.answer.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className={`p-6 rounded-3xl border shadow-2xl max-w-2xl w-full space-y-4 max-h-[80vh] overflow-y-auto ${
        darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
      }`}>
        
        {/* Search Bar Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-sky-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Richfield degrees, campuses, FAQs..."
            className={`w-full pl-11 pr-10 py-3 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 ${
              darkMode ? 'bg-slate-950 text-white border-slate-800' : 'bg-slate-50 text-slate-900 border-slate-200'
            }`}
          />
          <button onClick={onClose} className="absolute right-3.5 top-3.5 text-slate-400"><X className="w-5 h-5" /></button>
        </div>

        {/* Results Sections */}
        <div className="space-y-4 text-xs">
          {/* Programmes */}
          {filteredProgs.length > 0 && (
            <div>
              <div className="font-bold text-sky-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Qualifications ({filteredProgs.length})
              </div>
              <div className="space-y-1">
                {filteredProgs.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { onSelectProgramme(p.id); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm">{p.title}</div>
                      <div className="text-[10px] text-slate-500">{p.qualificationLevel} • NQF Level {p.nqfLevel}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Campuses */}
          {filteredCamps.length > 0 && (
            <div>
              <div className="font-bold text-emerald-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Campuses ({filteredCamps.length})
              </div>
              <div className="space-y-1">
                {filteredCamps.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { onSelectCampus(c.id); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm">{c.name}</div>
                      <div className="text-[10px] text-slate-500">{c.city}, {c.province}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FAQs */}
          {filteredFaqs.length > 0 && (
            <div>
              <div className="font-bold text-amber-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
              </div>
              <div className="space-y-2">
                {filteredFaqs.slice(0, 3).map((f) => (
                  <div key={f.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="font-bold">{f.question}</div>
                    <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{f.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
