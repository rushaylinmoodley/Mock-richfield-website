import React, { useState } from 'react';
import { Testimonial } from '../types';
import { 
  Quote, 
  Award, 
  Building2, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface SuccessStoriesProps {
  testimonials: Testimonial[];
  darkMode: boolean;
}

export const SuccessStories: React.FC<SuccessStoriesProps> = ({ testimonials, darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  const employerBadges = [
    'Amazon Web Services',
    'Deloitte Legal',
    'Standard Bank',
    'Vodacom SA',
    'Deriv Tech',
    'Microsoft Africa',
    'MTN Group'
  ];

  return (
    <section id="success-stories-section" className={`py-20 transition-colors font-sans ${
      darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider border border-emerald-500/20">
            <Award className="w-3.5 h-3.5" /> Proven Employability
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            Student Success Stories & Graduate Outcomes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            88.4% of Richfield graduates secure high-paying roles within 6 months. Here is what our alumni have achieved.
          </p>
        </div>

        {/* Featured Testimonial Spotlight Card */}
        {current && (
          <div className="rounded-3xl border shadow-2xl p-8 sm:p-12 relative overflow-hidden transition-all glass-card">
            <Quote className="absolute -top-4 -left-4 w-32 h-32 text-sky-500/10 -rotate-12 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Graduate Profile Image */}
              <div className="lg:col-span-4 text-center">
                <div className="relative w-36 h-36 mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-sky-500/30">
                  <img src={current.avatar} alt={current.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold font-serif mt-4">{current.name}</h3>
                <p className="text-xs text-sky-600 dark:text-sky-400 font-semibold">{current.programme}</p>
                <p className="text-[11px] text-slate-400">Class of {current.graduationYear}</p>
              </div>

              {/* Quote Content */}
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Now {current.currentRole} at {current.company}</span>
                </div>

                <blockquote className="text-base sm:text-xl font-serif leading-relaxed italic text-slate-800 dark:text-slate-200">
                  "{current.quote}"
                </blockquote>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified Graduate Employment Record</span>
                  </div>

                  {/* Carousel Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevSlide}
                      className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      aria-label="Previous Testimonial"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={nextSlide}
                      className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      aria-label="Next Testimonial"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Employer Verification Ticker */}
        <div className="mt-12 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block">
            Top Hiring Companies Recruiting Richfield Graduates
          </span>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {employerBadges.map((emp) => (
              <span
                key={emp}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
              >
                {emp}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
