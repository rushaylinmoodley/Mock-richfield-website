import React, { useState } from 'react';
import { Programme } from '../types';
import { 
  Compass, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap, 
  Award,
  BookOpen
} from 'lucide-react';

interface CareerPathwayFinderProps {
  programmes: Programme[];
  darkMode: boolean;
  onApplyForProgramme: (programmeId: string) => void;
}

export const CareerPathwayFinder: React.FC<CareerPathwayFinderProps> = ({
  programmes,
  darkMode,
  onApplyForProgramme
}) => {
  const [step, setStep] = useState(1);
  const [fieldInterest, setFieldInterest] = useState<'IT' | 'Business' | 'Law' | 'HR'>('IT');
  const [workStyle, setWorkStyle] = useState<'Code' | 'Lead' | 'Defend' | 'People'>('Code');
  const [userAps, setUserAps] = useState<number>(26);

  // Match recommendation
  const recommendedProg = programmes.find((p) => p.faculty === fieldInterest) || programmes[0];

  const handleReset = () => {
    setStep(1);
    setFieldInterest('IT');
    setWorkStyle('Code');
    setUserAps(26);
  };

  return (
    <section id="career-quiz-section" className={`py-16 transition-colors font-sans ${
      darkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider border border-indigo-500/20">
            <Compass className="w-3.5 h-3.5" /> Interactive Advisor
          </div>
          <h2 className="text-3xl font-extrabold font-serif">
            Richfield Career Pathway Finder
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Not sure which degree fits your goals? Answer 3 quick questions to find your ideal qualification and future career outcomes.
          </p>
        </div>

        {/* Quiz Box Card */}
        <div className="p-6 sm:p-8 rounded-3xl border shadow-xl transition-all glass-card">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <span className="text-sky-500">Step {step} of 3</span>
            <div className="flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`w-8 h-1.5 rounded-full transition-all ${
                    s <= step ? 'bg-sky-500' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step 1: Field of Interest */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-lg font-bold text-center">Which field excites you most?</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'IT', title: 'Information Technology & Software', desc: 'Cloud architecture, coding, cybersecurity, AI', icon: '💻' },
                  { id: 'Business', title: 'Business & Finance', desc: 'Entrepreneurship, marketing, management, economics', icon: '📈' },
                  { id: 'Law', title: 'Law & Justice (LLB)', desc: 'Constitutional law, litigation, corporate legal counsel', icon: '⚖️' },
                  { id: 'HR', title: 'Public Management & HR', desc: 'Talent recruitment, labor relations, organizational growth', icon: '🤝' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setFieldInterest(opt.id as any);
                      setStep(2);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all hover:-translate-y-0.5 ${
                      fieldInterest === opt.id
                        ? 'border-sky-500 bg-sky-500/10 shadow-lg'
                        : darkMode
                          ? 'border-slate-800 hover:border-slate-700 bg-slate-900'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{opt.icon}</div>
                    <div className="font-bold text-sm">{opt.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Ideal Work Environment */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="text-lg font-bold text-center">What is your ideal work environment?</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'Code', title: 'Building Tech & Cloud Systems', desc: 'Working with software frameworks, databases, and APIs' },
                  { id: 'Lead', title: 'Leading Strategy & Ventures', desc: 'Managing teams, pitching projects, analyzing markets' },
                  { id: 'Defend', title: 'Legal Advocacy & Courtrooms', desc: 'Drafting contracts, legal research, resolving disputes' },
                  { id: 'People', title: 'Developing & Supporting People', desc: 'Talent acquisition, company culture, employee wellness' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setWorkStyle(opt.id as any);
                      setStep(3);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      workStyle === opt.id
                        ? 'border-sky-500 bg-sky-500/10 shadow-lg'
                        : darkMode
                          ? 'border-slate-800 hover:border-slate-700 bg-slate-900'
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-sm">{opt.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  ← Back to Step 1
                </button>
              </div>
            </div>
          )}

          {/* Step 3: APS Score & Results */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/60 to-indigo-950 border border-sky-500/30 text-white space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> Recommended Richfield Qualification
                </div>

                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <span className="text-xs text-sky-300 font-semibold">{recommendedProg.facultyName}</span>
                    <h3 className="text-2xl font-extrabold font-serif">{recommendedProg.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{recommendedProg.shortDescription}</p>
                  </div>

                  <div className="bg-slate-900/90 px-4 py-3 rounded-xl border border-slate-700 text-center shrink-0">
                    <span className="text-[10px] uppercase text-slate-400 block font-bold">Qualification</span>
                    <span className="text-sm font-extrabold text-emerald-400 font-serif">NQF Level {recommendedProg.nqfLevel}</span>
                  </div>
                </div>

                {/* Key Inclusions */}
                <div className="pt-2 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Included Certifications: {recommendedProg.certificationsIncluded[0]}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Duration: {recommendedProg.durationYears} Years Full-Time</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                </button>

                <button
                  onClick={() => onApplyForProgramme(recommendedProg.id)}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>Apply for {recommendedProg.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
