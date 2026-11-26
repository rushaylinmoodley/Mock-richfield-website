import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  Award, 
  Users, 
  Building2, 
  GraduationCap, 
  CheckCircle2, 
  ShieldCheck, 
  Compass,
  Calculator,
  BookOpen
} from 'lucide-react';

interface HeroSectionProps {
  onOpenApply: () => void;
  onExploreProgrammes: () => void;
  onOpenVideo: () => void;
  onOpenCalculator: () => void;
  onOpenCareerQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenApply,
  onExploreProgrammes,
  onOpenVideo,
  onOpenCalculator,
  onOpenCareerQuiz
}) => {
  return (
    <div className="relative bg-slate-950 text-white overflow-hidden min-h-[85vh] flex flex-col justify-between">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80" 
          alt="Richfield Graduate Institute Campus"
          className="w-full h-full object-cover object-center opacity-30 scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-sky-400/30 backdrop-blur-md text-sky-300 text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>CHE Accredited & SAQA Registered Higher Education</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-serif text-white leading-[1.12]">
              Shape Your Future <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                With Richfield
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              South Africa’s premier institution for Information Technology, Business, Law, and Leadership. Graduate with CHE-accredited degrees and included AWS & Cisco certifications that guarantee industry employability.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-apply-now-btn"
                onClick={onOpenApply}
                className="px-7 py-3.5 rounded-xl font-extrabold text-sm text-slate-950 bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-300 hover:from-sky-200 hover:to-emerald-200 shadow-xl shadow-sky-500/20 hover:shadow-sky-500/30 transition-all duration-300 flex items-center gap-2 active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-blue-900" />
                <span>Apply for 2026 Intake</span>
                <ArrowRight className="w-4 h-4 text-blue-950" />
              </button>

              <button
                id="hero-explore-programmes-btn"
                onClick={onExploreProgrammes}
                className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 backdrop-blur-md hover:border-slate-600 transition-all duration-200 flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-sky-400" />
                <span>Explore Programmes</span>
              </button>

              <button
                id="hero-watch-video-btn"
                onClick={onOpenVideo}
                className="px-4 py-3.5 rounded-xl font-semibold text-xs text-slate-300 hover:text-white bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800 transition-colors flex items-center gap-2"
              >
                <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-400/30">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Campus Life Video</span>
              </button>
            </div>

            {/* Trust Highlights Checklist */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Application Fees</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Flexible Monthly Payments</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Free AWS & Cisco Badges</span>
              </div>
            </div>
          </div>

          {/* Right Card Column: Interactive Quick Tools Box */}
          <div className="lg:col-span-5">
            <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl shadow-blue-950/50 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-400">Student First Portal</div>
                  <h3 className="text-xl font-bold text-white">Start Your Journey</h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-lg">
                  R
                </div>
              </div>

              {/* Quick Action Buttons Grid */}
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={onOpenCareerQuiz}
                  className="w-full p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 hover:border-sky-500/50 transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                        Career Pathway Finder
                      </div>
                      <div className="text-xs text-slate-400">Find the perfect degree for your Matric subjects</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
                </button>

                <button
                  onClick={onOpenCalculator}
                  className="w-full p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 hover:border-emerald-500/50 transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                        Tuition Fee Calculator
                      </div>
                      <div className="text-xs text-slate-400">Estimate monthly payments & early bird discounts</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </button>

                <button
                  onClick={onOpenApply}
                  className="w-full p-3.5 rounded-xl bg-gradient-to-r from-blue-900/60 to-indigo-900/60 hover:from-blue-900 hover:to-indigo-900 border border-sky-500/30 transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center font-bold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                        Fast Online Application
                      </div>
                      <div className="text-xs text-slate-300">Complete application in under 5 minutes</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-all" />
                </button>
              </div>

              {/* Status Indicator */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Admissions Office Open Today
                </span>
                <span className="text-sky-400 font-medium">8 Campuses Across SA</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Animated Live Statistics Counter Bar */}
      <div className="relative z-10 bg-slate-900/90 border-t border-slate-800/80 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x-0 md:divide-x divide-slate-800">
            
            <div className="p-2 space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-1 font-serif">
                <Users className="w-5 h-5 text-sky-400 inline" />
                <span>25,000+</span>
              </div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Active Students</p>
            </div>

            <div className="p-2 space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight flex items-center justify-center gap-1 font-serif">
                <Award className="w-5 h-5 text-emerald-400 inline" />
                <span>88.4%</span>
              </div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Graduate Employment</p>
            </div>

            <div className="p-2 space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-300 tracking-tight flex items-center justify-center gap-1 font-serif">
                <Building2 className="w-5 h-5 text-sky-300 inline" />
                <span>8 Campuses</span>
              </div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Across South Africa</p>
            </div>

            <div className="p-2 space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 tracking-tight flex items-center justify-center gap-1 font-serif">
                <GraduationCap className="w-5 h-5 text-amber-300 inline" />
                <span>30+ Degrees</span>
              </div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">CHE & SAQA Accredited</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
