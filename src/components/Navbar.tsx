import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Search, 
  User, 
  Sun, 
  Moon, 
  ChevronDown, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  Globe, 
  BookOpen, 
  Sparkles,
  MapPin,
  HelpCircle,
  FileText,
  ShieldCheck,
  Calculator,
  Compass
} from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  onOpenSearch: () => void;
  onOpenApply: () => void;
  onOpenProspectus: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  highContrast,
  setHighContrast,
  activeView,
  setActiveView,
  onOpenSearch,
  onOpenApply,
  onOpenProspectus
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'programmes', label: 'Programmes', mega: 'programmes' },
    { id: 'admissions', label: 'Admissions & Fees', mega: 'admissions' },
    { id: 'campuses', label: 'Campuses', mega: 'campuses' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'research', label: 'Research' },
    { id: 'portal', label: 'Student Portal' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 font-sans">
      {/* Top Utility Announcement Bar */}
      <div className={`text-xs transition-colors border-b ${
        darkMode ? 'bg-slate-950 text-slate-300 border-slate-800' : 'bg-slate-900 text-slate-200 border-slate-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap text-center sm:text-left justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1 text-sky-400 font-medium">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> 2026 Intake Applications Open
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <a href="tel:+27118032000" className="hidden md:inline-flex items-center gap-1 hover:text-sky-300 transition-colors">
              <Phone className="w-3 h-3" /> +27 (0)11 803 2000
            </a>
            <span className="hidden lg:inline text-slate-500">|</span>
            <span className="hidden lg:inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> CHE Accredited & SAQA Registered
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="relative group">
              <button 
                id="language-selector-btn"
                className="flex items-center gap-1 hover:text-white transition-colors py-0.5"
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                <span>{selectedLanguage}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute right-0 top-full hidden group-hover:block bg-slate-900 border border-slate-700 rounded-md shadow-xl py-1 min-w-[120px] z-50">
                {['English', 'isiZulu', 'Afrikaans', 'Sesotho'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className="block w-full text-left px-3 py-1 text-xs text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* High Contrast Mode Toggle */}
            <button
              id="high-contrast-toggle-btn"
              onClick={() => setHighContrast(!highContrast)}
              className={`px-2 py-0.5 text-[10px] uppercase font-semibold rounded border transition-colors ${
                highContrast 
                  ? 'bg-yellow-400 text-black border-yellow-300' 
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
              title="Toggle High Contrast Mode"
            >
              Contrast
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="dark-mode-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme mode"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-300" />}
            </button>

            {/* Student Portal Quick Access Link */}
            <button
              id="nav-student-portal-quick-btn"
              onClick={() => setActiveView('portal')}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-2.5 py-0.5 rounded border border-slate-700 transition-colors"
            >
              <User className="w-3 h-3 text-sky-400" />
              Portal Login
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="transition-all duration-300 glass-nav shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <button 
              id="brand-logo-btn"
              onClick={() => { setActiveView('home'); setMegaMenuOpen(null); }}
              className="flex items-center gap-3 text-left group"
            >
              <div className="relative w-11 h-11 bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-900/30 group-hover:scale-105 transition-transform duration-300 border border-blue-400/30">
                <GraduationCap className="w-6 h-6 text-sky-300" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-sky-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold">R</div>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-xl font-extrabold tracking-tight font-serif ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    RICHFIELD
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-bold px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    SA
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide uppercase">
                  Graduate Institute of Technology
                </p>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div 
                  key={link.id} 
                  className="relative group"
                  onMouseEnter={() => link.mega && setMegaMenuOpen(link.mega)}
                  onMouseLeave={() => setMegaMenuOpen(null)}
                >
                  <button
                    id={`nav-link-${link.id}`}
                    onClick={() => {
                      setActiveView(link.id);
                      setMegaMenuOpen(null);
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1 ${
                      activeView === link.id
                        ? 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40'
                        : darkMode
                          ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                          : 'text-slate-700 hover:text-blue-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                    {link.mega && <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform" />}
                  </button>

                  {/* Mega Menu Flyout for Programmes */}
                  {link.mega === 'programmes' && megaMenuOpen === 'programmes' && (
                    <div className="absolute top-full left-0 w-[580px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" /> Faculties & Qualifications
                        </h4>
                        <ul className="space-y-2 text-sm">
                          <li>
                            <button 
                              onClick={() => { setActiveView('programmes'); setMegaMenuOpen(null); }}
                              className="w-full text-left font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 flex items-center justify-between group/item p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                              <span>Faculty of IT & Computer Science</span>
                              <span className="text-[10px] bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 px-1.5 py-0.5 rounded font-semibold">BSc & Certs</span>
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { setActiveView('programmes'); setMegaMenuOpen(null); }}
                              className="w-full text-left font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 flex items-center justify-between group/item p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                              <span>Faculty of Business & Economics</span>
                              <span className="text-[10px] bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-semibold">BCom</span>
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { setActiveView('programmes'); setMegaMenuOpen(null); }}
                              className="w-full text-left font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 flex items-center justify-between group/item p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                              <span>Faculty of Law (LLB)</span>
                              <span className="text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 px-1.5 py-0.5 rounded font-semibold">NQF 8</span>
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { setActiveView('programmes'); setMegaMenuOpen(null); }}
                              className="w-full text-left font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 flex items-center justify-between group/item p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                              <span>Public Management & HR</span>
                              <span className="text-[10px] bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 px-1.5 py-0.5 rounded font-semibold">Diploma</span>
                            </button>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
                        <div>
                          <div className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-950/60 px-2 py-0.5 rounded mb-2">
                            <Sparkles className="w-3 h-3" /> Included AWS & Cisco Certs
                          </div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                            Graduate with Global Vendor Badges
                          </h5>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            AWS Academy, Cisco CCNA, and IBM certifications integrated at R0 extra cost.
                          </p>
                        </div>

                        <button 
                          onClick={() => { setActiveView('programmes'); setMegaMenuOpen(null); }}
                          className="mt-3 w-full text-center py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors"
                        >
                          Browse All 30+ Qualifications →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Mega Menu Flyout for Admissions */}
                  {link.mega === 'admissions' && megaMenuOpen === 'admissions' && (
                    <div className="absolute top-full left-0 w-[480px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-5 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                      <div className="space-y-3 text-sm">
                        <button 
                          onClick={() => { setActiveView('admissions'); setMegaMenuOpen(null); }}
                          className="w-full text-left p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 block"
                        >
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-sky-500" /> Apply Online 2026
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Fast 5-minute online application</div>
                        </button>

                        <button 
                          onClick={() => { setActiveView('admissions'); setMegaMenuOpen(null); }}
                          className="w-full text-left p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 block"
                        >
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <Calculator className="w-4 h-4 text-emerald-500" /> Tuition Calculator
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Calculate monthly fees & discounts</div>
                        </button>

                        <button 
                          onClick={() => { onOpenProspectus(); setMegaMenuOpen(null); }}
                          className="w-full text-left p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 block"
                        >
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-amber-500" /> Download Prospectus
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Official 2026 Academic Guide PDF</div>
                        </button>
                      </div>

                      <div className="bg-gradient-to-br from-blue-900 to-slate-900 p-4 rounded-xl text-white flex flex-col justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-sky-300 font-bold mb-1">APS Calculator</div>
                          <p className="text-xs text-slate-300">Unsure if your Matric score qualifies? Speak to Richie AI or calculate live.</p>
                        </div>
                        <button 
                          onClick={onOpenApply}
                          className="mt-3 w-full py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-lg shadow transition-colors"
                        >
                          Start Application →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Navbar Action Controls */}
            <div className="flex items-center gap-2.5">
              {/* Search Trigger */}
              <button
                id="navbar-search-btn"
                onClick={onOpenSearch}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-medium border border-slate-200 dark:border-slate-800"
                title="Search Richfield (Cmd+K)"
              >
                <Search className="w-4 h-4 text-sky-500" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded font-mono">⌘K</kbd>
              </button>

              {/* Prospectus Button */}
              <button
                id="navbar-prospectus-btn"
                onClick={onOpenProspectus}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
              >
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>Prospectus</span>
              </button>

              {/* Apply Now Primary CTA */}
              <button
                id="navbar-apply-now-btn"
                onClick={onOpenApply}
                className="relative group overflow-hidden px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-blue-600 via-sky-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 flex items-center gap-1.5 active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
                <span>Apply Now</span>
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveView(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${
                    activeView === link.id
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-bold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown className="-rotate-90 w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <button
                onClick={() => { onOpenApply(); setMobileMenuOpen(false); }}
                className="w-full py-3 bg-blue-600 text-white font-bold text-sm rounded-xl text-center shadow"
              >
                Start 2026 Online Application
              </button>

              <button
                onClick={() => { onOpenProspectus(); setMobileMenuOpen(false); }}
                className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm rounded-xl text-center"
              >
                Download 2026 Prospectus PDF
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
