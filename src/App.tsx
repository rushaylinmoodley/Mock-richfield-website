import React, { useState, useEffect } from 'react';
import { PROGRAMMES_DATA, CAMPUSES_DATA, TESTIMONIALS_DATA, NEWS_DATA, EVENTS_DATA, FAQS_DATA, MOCK_STUDENT_PORTAL } from './data/mockData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgrammesGrid } from './components/ProgrammesGrid';
import { WhyChooseRichfield } from './components/WhyChooseRichfield';
import { CampusExplorer } from './components/CampusExplorer';
import { TuitionCalculator } from './components/TuitionCalculator';
import { CareerPathwayFinder } from './components/CareerPathwayFinder';
import { SuccessStories } from './components/SuccessStories';
import { NewsAndEvents } from './components/NewsAndEvents';
import { ApplicationWizard } from './components/ApplicationWizard';
import { StudentPortalPreview } from './components/StudentPortalPreview';
import { AIChatWidget } from './components/AIChatWidget';
import { ProspectusModal } from './components/ProspectusModal';
import { SearchModal } from './components/SearchModal';
import { VideoModal } from './components/VideoModal';
import { Footer } from './components/Footer';

import { 
  ArrowUp, 
  Sparkles, 
  BookOpen, 
  Building, 
  HelpCircle, 
  ChevronDown, 
  CheckCircle2, 
  ShieldCheck, 
  Calculator, 
  Users, 
  Award,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [activeView, setActiveView] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Modals
  const [applyWizardOpen, setApplyWizardOpen] = useState(false);
  const [applyPrefillProgramme, setApplyPrefillProgramme] = useState<string | undefined>(undefined);
  const [applyPrefillCampus, setApplyPrefillCampus] = useState<string | undefined>(undefined);
  
  const [prospectusModalOpen, setProspectusModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Keyboard shortcut for Search (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll listener for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApply = (progId?: string, campusId?: string) => {
    setApplyPrefillProgramme(progId);
    setApplyPrefillCampus(campusId);
    setApplyWizardOpen(true);
  };

  return (
    <div className={`min-h-screen transition-colors font-sans selection:bg-sky-500 selection:text-white bg-frosted-mesh ${
      highContrast 
        ? 'bg-black text-yellow-300 font-extrabold' 
        : darkMode 
          ? 'text-slate-100' 
          : 'text-slate-900'
    }`}>
      
      {/* Navigation Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenApply={() => handleOpenApply()}
        onOpenProspectus={() => setProspectusModalOpen(true)}
      />

      {/* VIEW ROUTING & BODY CONTENT */}
      <main>
        {/* HOMEPAGE VIEW */}
        {activeView === 'home' && (
          <>
            <HeroSection
              onOpenApply={() => handleOpenApply()}
              onExploreProgrammes={() => {
                setActiveView('programmes');
                const el = document.getElementById('programmes-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenVideo={() => setVideoModalOpen(true)}
              onOpenCalculator={() => {
                setActiveView('admissions');
                const el = document.getElementById('tuition-calculator-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenCareerQuiz={() => {
                const el = document.getElementById('career-quiz-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setActiveView('programmes');
              }}
            />

            <WhyChooseRichfield darkMode={darkMode} />

            <ProgrammesGrid
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onOpenApplyForProgramme={(progId) => handleOpenApply(progId)}
            />

            <TuitionCalculator
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onApplyWithPlan={(progId) => handleOpenApply(progId)}
            />

            <CampusExplorer
              campuses={CAMPUSES_DATA}
              darkMode={darkMode}
              onOpenApplyForCampus={(campusId) => handleOpenApply(undefined, campusId)}
            />

            <CareerPathwayFinder
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onApplyForProgramme={(progId) => handleOpenApply(progId)}
            />

            <SuccessStories
              testimonials={TESTIMONIALS_DATA}
              darkMode={darkMode}
            />

            <NewsAndEvents
              news={NEWS_DATA}
              events={EVENTS_DATA}
              darkMode={darkMode}
            />

            {/* FAQ Accordion Section */}
            <section className={`py-16 border-t ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="text-center space-y-3 mb-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider border border-amber-500/20">
                    <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
                  </div>
                  <h2 className="text-3xl font-extrabold font-serif">Got Questions About Richfield?</h2>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  {FAQS_DATA.map((faq) => (
                    <details
                      key={faq.id}
                      className={`group p-4 rounded-2xl border transition-all ${
                        darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                      }`}
                    >
                      <summary className="font-bold cursor-pointer list-none flex items-center justify-between text-slate-900 dark:text-white">
                        <span>{faq.question}</span>
                        <ChevronDown className="w-4 h-4 text-sky-500 transition-transform group-open:rotate-180 shrink-0" />
                      </summary>
                      <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </section>

            {/* Final High-Converting Call to Action Banner */}
            <section className="py-20 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 text-white text-center relative overflow-hidden">
              <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
                <span className="px-3.5 py-1.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-bold uppercase tracking-wider">
                  2026 Academic Year Applications
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold font-serif leading-tight">
                  Ready to Shape Your Tomorrow With Richfield?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                  Take the first step towards a globally accredited qualification with built-in AWS & Cisco vendor certifications. Fast 5-minute online application with zero application fee.
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => handleOpenApply()}
                    className="px-8 py-4 bg-gradient-to-r from-sky-300 via-sky-400 to-emerald-300 text-slate-950 font-extrabold text-sm rounded-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-blue-900" />
                    <span>Apply Online Today</span>
                  </button>

                  <button
                    onClick={() => setProspectusModalOpen(true)}
                    className="px-6 py-4 bg-slate-900/80 hover:bg-slate-900 text-white font-bold text-sm rounded-2xl border border-slate-700"
                  >
                    Download Prospectus PDF
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PROGRAMMES DEDICATED PAGE */}
        {activeView === 'programmes' && (
          <div className="py-8">
            <ProgrammesGrid
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onOpenApplyForProgramme={(progId) => handleOpenApply(progId)}
            />
            <CareerPathwayFinder
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onApplyForProgramme={(progId) => handleOpenApply(progId)}
            />
          </div>
        )}

        {/* ADMISSIONS & FEES DEDICATED PAGE */}
        {activeView === 'admissions' && (
          <div className="py-8 space-y-12">
            <TuitionCalculator
              programmes={PROGRAMMES_DATA}
              darkMode={darkMode}
              onApplyWithPlan={(progId) => handleOpenApply(progId)}
            />

            {/* Step-by-step Admissions Criteria */}
            <section className={`py-12 max-w-7xl mx-auto px-4 sm:px-6 rounded-3xl border ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <h2 className="text-2xl font-bold font-serif mb-6 text-center">Admission & Financing Guidelines</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="font-bold text-sm text-sky-500">Degree Admissions (APS 24+)</h3>
                  <p className="text-slate-500 dark:text-slate-400">National Senior Certificate with Bachelor endorsement. Pure Maths or Maths Literacy depending on qualification.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="font-bold text-sm text-emerald-500">Bursaries & Merit Scholarships</h3>
                  <p className="text-slate-500 dark:text-slate-400">Up to 40% tuition bursaries for high achieving Matriculants (APS 32+) and early settlement discounts.</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <h3 className="font-bold text-sm text-amber-500">Payment Flexibility</h3>
                  <p className="text-slate-500 dark:text-slate-400">Pay via 10 interest-free monthly debit order installments with no hidden registration surcharges.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* CAMPUSES DEDICATED PAGE */}
        {activeView === 'campuses' && (
          <div className="py-8">
            <CampusExplorer
              campuses={CAMPUSES_DATA}
              darkMode={darkMode}
              onOpenApplyForCampus={(campusId) => handleOpenApply(undefined, campusId)}
            />
          </div>
        )}

        {/* STUDENT LIFE VIEW */}
        {activeView === 'student-life' && (
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Vibrant Campus Community</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-serif">Life at Richfield</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">From robotics clubs and hackathons to legal moot courts and sports leagues, discover a holistic student experience.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
              {[
                { title: 'Tech & Hackathon Clubs', img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80', desc: 'Participate in annual AWS & Cisco cloud hackathons and robotics engineering competitions.' },
                { title: 'Moot Court Litigation Club', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80', desc: 'Practical courtroom experience preparing law scholars for national legal trials.' },
                { title: 'Student Support & Wellness', img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80', desc: 'Free academic counseling, career placement advisory, and peer mentorship.' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-3xl border overflow-hidden bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-3 p-4">
                  <img src={item.img} alt={item.title} className="w-full h-40 object-cover rounded-2xl" />
                  <h3 className="font-bold text-base font-serif">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RESEARCH VIEW */}
        {activeView === 'research' && (
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-500">Innovation & Excellence</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-serif">Richfield Research Incubator</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Pioneering research in cloud security, artificial intelligence, South African constitutional law, and micro-entrepreneurship.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <span className="font-bold text-sky-500">Center for Artificial Intelligence & Cybersecurity</span>
                <h3 className="text-lg font-bold font-serif">Applied Machine Learning in SA Financial Systems</h3>
                <p className="text-slate-500">Investigating zero-trust security architecture for digital banking in Africa.</p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <span className="font-bold text-emerald-500">Faculty of Law Research Center</span>
                <h3 className="text-lg font-bold font-serif">POPIA & Data Sovereignty in Cloud Computing</h3>
                <p className="text-slate-500">Analyzing legal frameworks governing cross-border data transfer in sub-Saharan Africa.</p>
              </div>
            </div>
          </section>
        )}

        {/* STUDENT PORTAL VIEW */}
        {activeView === 'portal' && (
          <StudentPortalPreview
            portalData={MOCK_STUDENT_PORTAL}
            darkMode={darkMode}
            onExitPortal={() => setActiveView('home')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        darkMode={darkMode}
        setActiveView={setActiveView}
        onOpenApply={() => handleOpenApply()}
        onOpenProspectus={() => setProspectusModalOpen(true)}
      />

      {/* FLOATING AI CHAT WIDGET */}
      <AIChatWidget
        darkMode={darkMode}
        onOpenApply={() => handleOpenApply()}
      />

      {/* BACK TO TOP FLOATING BUTTON */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-5 z-40 p-3 rounded-2xl bg-slate-900 text-sky-400 border border-slate-700 shadow-2xl hover:bg-slate-800 transition-all"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* MODALS */}
      {applyWizardOpen && (
        <ApplicationWizard
          programmes={PROGRAMMES_DATA}
          campuses={CAMPUSES_DATA}
          darkMode={darkMode}
          prefilledProgrammeId={applyPrefillProgramme}
          prefilledCampusId={applyPrefillCampus}
          onClose={() => setApplyWizardOpen(false)}
        />
      )}

      {prospectusModalOpen && (
        <ProspectusModal
          darkMode={darkMode}
          onClose={() => setProspectusModalOpen(false)}
        />
      )}

      {searchModalOpen && (
        <SearchModal
          programmes={PROGRAMMES_DATA}
          campuses={CAMPUSES_DATA}
          faqs={FAQS_DATA}
          darkMode={darkMode}
          onClose={() => setSearchModalOpen(false)}
          onSelectProgramme={(progId) => {
            setActiveView('programmes');
            handleOpenApply(progId);
          }}
          onSelectCampus={(campusId) => {
            setActiveView('campuses');
          }}
        />
      )}

      {videoModalOpen && (
        <VideoModal
          darkMode={darkMode}
          onClose={() => setVideoModalOpen(false)}
        />
      )}

    </div>
  );
}
