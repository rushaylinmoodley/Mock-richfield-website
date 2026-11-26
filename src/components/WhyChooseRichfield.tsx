import React from 'react';
import { 
  Sparkles, 
  Award, 
  Cpu, 
  Globe, 
  ShieldCheck, 
  CreditCard, 
  Briefcase, 
  Users2, 
  CheckCircle2
} from 'lucide-react';

interface WhyChooseRichfieldProps {
  darkMode: boolean;
}

export const WhyChooseRichfield: React.FC<WhyChooseRichfieldProps> = ({ darkMode }) => {
  const pillars = [
    {
      icon: Award,
      title: 'Free AWS & Cisco Certifications',
      description: 'Official international vendor badges from AWS Academy, Cisco CCNA, and IBM embedded directly in your degree at R0 extra cost.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Briefcase,
      title: '88.4% Graduate Employment',
      description: 'Our dedicated Career Placement Hub connects graduates directly with over 45 hiring corporate partners before graduation.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Cpu,
      title: 'High-Tech Superlabs',
      description: 'State-of-the-art robotics, Cisco CCNA hardware racks, cloud computing sandboxes, and simulated courtroom environments.',
      color: 'from-blue-500 to-sky-500'
    },
    {
      icon: Globe,
      title: 'Flexible On-Campus & Online',
      description: 'Choose between full-time campus life across 8 South African tech hubs or 100% distance learning through our modern LMS portal.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: ShieldCheck,
      title: 'CHE & SAQA Accredited',
      description: 'All degrees, diplomas, and higher certificates are fully recognized on the NQF by SAQA and accredited by the Council on Higher Education.',
      color: 'from-sky-500 to-blue-600'
    },
    {
      icon: CreditCard,
      title: 'Interest-Free Monthly Tuition',
      description: 'Affordable, predictable payment plans with zero hidden fees, early settlement discounts, and merit bursaries up to 50%.',
      color: 'from-rose-500 to-pink-500'
    },
    {
      icon: Users2,
      title: 'Industry Expert Lecturers',
      description: 'Learn directly from seasoned software architects, advocate practitioners, and corporate executives with real-world expertise.',
      color: 'from-cyan-500 to-teal-500'
    },
    {
      icon: Sparkles,
      title: '350,000+ Global Alumni Network',
      description: 'Join a powerful network of successful leaders operating at Microsoft, Vodacom, Standard Bank, Deloitte, and AWS.',
      color: 'from-amber-400 to-yellow-500'
    }
  ];

  const partners = [
    { name: 'AWS Academy', logo: 'AWS' },
    { name: 'Cisco Networking Academy', logo: 'CISCO' },
    { name: 'Microsoft Learn', logo: 'MICROSOFT' },
    { name: 'IBM Skills Network', logo: 'IBM' },
    { name: 'Oracle University', logo: 'ORACLE' },
    { name: 'CompTIA Authorized', logo: 'COMPTIA' },
    { name: 'LexisNexis Legal', logo: 'LEXIS' }
  ];

  return (
    <section className={`py-20 transition-colors ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" /> The Richfield Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            Why Leading Employers Prefer Richfield Graduates
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            We bridge the gap between academic theory and real-world execution by embedding actual industry certifications and workplace technology into every qualification.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between glass-card ${
                  darkMode
                    ? 'hover:border-sky-400/50 hover:shadow-sky-500/10'
                    : 'hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/10'
                }`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pillar.color} p-0.5 shadow-md`}>
                    <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white">
                      <IconComponent className="w-6 h-6 text-sky-300" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-serif leading-snug group-hover:text-sky-500 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified Advantage</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Industry Partner Certifications Ticker */}
        <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800/80 text-center space-y-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Official Global Industry & Certification Partners
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-80 hover:opacity-100 transition-opacity">
            {partners.map((p) => (
              <div 
                key={p.name}
                className={`px-4 py-2.5 rounded-2xl border font-bold text-xs tracking-wider font-mono transition-transform hover:scale-105 ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-800 text-slate-300' 
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <span className="text-sky-500 font-extrabold mr-1 shadow-sm">❖</span>
                {p.name}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
