import React, { useState, useMemo } from 'react';
import { Programme, FacultyType, QualificationLevel } from '../types';
import { 
  Search, 
  Filter, 
  Clock, 
  Award, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  X,
  Building,
  DollarSign,
  ShieldCheck,
  Briefcase
} from 'lucide-react';

interface ProgrammesGridProps {
  programmes: Programme[];
  darkMode: boolean;
  onOpenApplyForProgramme: (progId: string) => void;
}

export const ProgrammesGrid: React.FC<ProgrammesGridProps> = ({
  programmes,
  darkMode,
  onOpenApplyForProgramme
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyType | 'All'>('All');
  const [selectedLevel, setSelectedLevel] = useState<QualificationLevel | 'All'>('All');
  const [selectedProgrammeModal, setSelectedProgrammeModal] = useState<Programme | null>(null);

  const filteredProgrammes = useMemo(() => {
    return programmes.filter((prog) => {
      const matchesSearch = 
        prog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prog.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prog.saqaId.includes(searchTerm);

      const matchesFaculty = selectedFaculty === 'All' || prog.faculty === selectedFaculty;
      const matchesLevel = selectedLevel === 'All' || prog.qualificationLevel === selectedLevel;

      return matchesSearch && matchesFaculty && matchesLevel;
    });
  }, [programmes, searchTerm, selectedFaculty, selectedLevel]);

  return (
    <section id="programmes-section" className={`py-16 transition-colors font-sans ${
      darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider border border-sky-500/20">
            <GraduationCap className="w-3.5 h-3.5" /> Accredited Qualifications
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-serif ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Explore Our World-Class Programmes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Engineered with top industry partners to deliver practical skills, vendor certifications, and an 88%+ graduate employment rate.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="p-4 sm:p-6 rounded-3xl shadow-lg border mb-10 transition-colors glass-card">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search degrees, SAQA ID, modules..."
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Faculty Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {(['All', 'IT', 'Business', 'Law', 'HR'] as const).map((fac) => (
                <button
                  key={fac}
                  onClick={() => setSelectedFaculty(fac)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedFaculty === fac
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : darkMode
                        ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {fac === 'All' ? 'All Faculties' : fac === 'IT' ? 'IT & Computing' : fac === 'Business' ? 'Business' : fac === 'Law' ? 'Law (LLB)' : 'Public/HR'}
                </button>
              ))}
            </div>

            {/* Level Selector Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-sky-500" />
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value as QualificationLevel | 'All')}
                aria-label="Filter by Qualification Level"
                className={`px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <option value="All">All Qualification Levels</option>
                <option value="Bachelor Degree">Bachelor Degree (NQF 7/8)</option>
                <option value="Diploma">Diploma (NQF 6)</option>
                <option value="Higher Certificate">Higher Certificate (NQF 5)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Programme Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProgrammes.map((prog) => (
            <div
              key={prog.id}
              className={`group relative rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 glass-card ${
                darkMode 
                  ? 'hover:border-sky-400/50 hover:shadow-sky-950/40' 
                  : 'hover:border-sky-400/60 hover:shadow-2xl'
              }`}
            >
              <div>
                {/* Image Header with Faculty Tag & NQF Badge */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {prog.badge && (
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow">
                      {prog.badge}
                    </div>
                  )}

                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-sky-300 border border-sky-400/30 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    NQF Level {prog.nqfLevel}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
                    <span className="font-semibold">{prog.qualificationLevel}</span>
                    <span className="text-slate-400 text-[11px]">SAQA ID: {prog.saqaId}</span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      {prog.facultyName}
                    </span>
                    <h3 className={`text-xl font-bold font-serif leading-snug mt-1 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {prog.shortDescription}
                  </p>

                  {/* Included Industry Certifications */}
                  {prog.certificationsIncluded.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-400" /> Free Included Vendor Badges
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {prog.certificationsIncluded.map((cert) => (
                          <span
                            key={cert}
                            className="text-[10px] bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 px-2 py-0.5 rounded font-medium"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Stats: Duration & Fee preview */}
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-sky-500" />
                      <span>{prog.durationYears} Years Full-time</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                      <Award className="w-3.5 h-3.5 text-emerald-500" />
                      <span>From R{prog.tuitionFees.monthlyInstallment.toLocaleString()}/mo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-2">
                <button
                  onClick={() => setSelectedProgrammeModal(prog)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border ${
                    darkMode
                      ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Curriculum & Modules</span>
                </button>

                <button
                  onClick={() => onOpenApplyForProgramme(prog.id)}
                  className="py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-all flex items-center gap-1"
                >
                  <span>Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredProgrammes.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold">No programmes found matching your criteria</h3>
            <p className="text-xs text-slate-500">Try clearing filters or searching for terms like "IT", "Law", or "Business".</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedFaculty('All'); setSelectedLevel('All'); }}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Programme Detail Curriculum Modal */}
      {selectedProgrammeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border p-6 sm:p-8 ${
            darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
          }`}>
            <button
              onClick={() => setSelectedProgrammeModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                  {selectedProgrammeModal.qualificationLevel} • NQF {selectedProgrammeModal.nqfLevel}
                </span>
                <span className="text-xs font-medium text-slate-500">SAQA ID: {selectedProgrammeModal.saqaId}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif">
                {selectedProgrammeModal.title}
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProgrammeModal.fullDescription}
              </p>
            </div>

            {/* Entry Requirements & Career Outcomes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              
              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Entry Requirements
                </h4>
                <ul className="text-xs space-y-2 text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Matric:</strong> {selectedProgrammeModal.entryRequirements.matricExemption}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Minimum APS:</strong> {selectedProgrammeModal.entryRequirements.minimumAps} Score</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Maths:</strong> {selectedProgrammeModal.entryRequirements.mathsRequirement}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>English:</strong> {selectedProgrammeModal.entryRequirements.englishRequirement}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" /> Career Opportunities
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProgrammeModal.careerOutcomes.map((career) => (
                    <span
                      key={career}
                      className="text-xs bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-200 border border-sky-300/30 px-2.5 py-1 rounded-lg font-medium"
                    >
                      {career}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-500 block mb-1">Included Certifications:</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedProgrammeModal.certificationsIncluded.map((c) => (
                      <span key={c} className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-semibold">
                        ✓ {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Year-by-Year Curriculum Module Breakdown */}
            <div className="space-y-4 my-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-sky-500" /> Module & Curriculum Breakdown
              </h4>

              <div className="space-y-4">
                {selectedProgrammeModal.yearlyModules.map((yearGroup) => (
                  <div 
                    key={yearGroup.year}
                    className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50/50 dark:bg-slate-950/50"
                  >
                    <h5 className="text-xs font-extrabold uppercase text-sky-600 dark:text-sky-400 mb-3">
                      Academic Year {yearGroup.year} Modules
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {yearGroup.modules.map((m) => (
                        <div key={m.code} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="font-mono text-[10px] font-bold text-sky-500 block">{m.code}</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{m.name}</span>
                          </div>
                          <span className="text-[10px] font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                            {m.credits} Credits
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-500 block">Annual Tuition Estimate:</span>
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-serif">
                  R{selectedProgrammeModal.tuitionFees.upfrontAnnual.toLocaleString()}
                  <span className="text-xs font-sans text-slate-500 font-normal"> / year or R{selectedProgrammeModal.tuitionFees.monthlyInstallment.toLocaleString()}/mo</span>
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedProgrammeModal(null)}
                  className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    const progId = selectedProgrammeModal.id;
                    setSelectedProgrammeModal(null);
                    onOpenApplyForProgramme(progId);
                  }}
                  className="flex-1 sm:flex-none px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition-all"
                >
                  Apply Online Now →
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
