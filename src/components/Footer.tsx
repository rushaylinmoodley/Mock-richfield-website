import React, { useState } from 'react';
import { 
  GraduationCap, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  ArrowRight,
  Globe,
  ExternalLink
} from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  setActiveView: (view: string) => void;
  onOpenApply: () => void;
  onOpenProspectus: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  darkMode,
  setActiveView,
  onOpenApply,
  onOpenProspectus
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className={`transition-colors font-sans border-t ${
      darkMode ? 'bg-slate-950 text-slate-300 border-slate-800' : 'bg-slate-900 text-slate-200 border-slate-800'
    }`}>
      {/* Top Accreditation & Trust Banner */}
      <div className="border-b border-slate-800 py-6 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">DHET Registered & CHE Accredited</span>
              <span className="text-slate-400 text-[11px]">Private Higher Education Registration No. 2000/HE07/008</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-slate-400 font-medium text-[11px]">
            <span>SAQA ID Registered</span>
            <span>•</span>
            <span>NQF Levels 5 to 8</span>
            <span>•</span>
            <span>AWS Academy Member</span>
            <span>•</span>
            <span>Cisco Networking Academy</span>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold font-serif text-lg">
                R
              </div>
              <div>
                <span className="text-xl font-extrabold font-serif text-white block leading-none">RICHFIELD</span>
                <span className="text-[10px] text-sky-400 font-semibold tracking-wider uppercase">Graduate Institute of Technology</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empowering South Africa’s future leaders in Information Technology, Business, Law, and Public Management through accredited higher education and integrated global vendor certifications.
            </p>

            {/* Newsletter Box */}
            <div className="pt-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider block mb-2">
                Subscribe for 2026 Admissions Updates
              </span>

              {subscribed ? (
                <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! Check your inbox for updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl text-xs bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Faculties</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActiveView('programmes')} className="hover:text-sky-400 transition-colors">Information Technology & CS</button></li>
              <li><button onClick={() => setActiveView('programmes')} className="hover:text-sky-400 transition-colors">Business Administration & Eco</button></li>
              <li><button onClick={() => setActiveView('programmes')} className="hover:text-sky-400 transition-colors">Faculty of Law (LLB Degree)</button></li>
              <li><button onClick={() => setActiveView('programmes')} className="hover:text-sky-400 transition-colors">Public Management & HR</button></li>
              <li><button onClick={() => setActiveView('programmes')} className="hover:text-sky-400 transition-colors">Media & Digital Marketing</button></li>
            </ul>
          </div>

          {/* Admissions & Portal Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Admissions & Portal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={onOpenApply} className="text-sky-400 font-bold hover:underline">Apply Online 2026</button></li>
              <li><button onClick={() => setActiveView('admissions')} className="hover:text-sky-400 transition-colors">Tuition & Fee Calculator</button></li>
              <li><button onClick={onOpenProspectus} className="hover:text-sky-400 transition-colors">Download 2026 Prospectus</button></li>
              <li><button onClick={() => setActiveView('portal')} className="hover:text-sky-400 transition-colors">Student Portal Login</button></li>
              <li><button onClick={() => setActiveView('portal')} className="hover:text-sky-400 transition-colors">Staff Portal Access</button></li>
            </ul>
          </div>

          {/* Campuses & Contact */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Contact & Campuses</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="tel:+27118032000" className="hover:text-white">+27 (0)11 803 2000</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a href="mailto:apply@richfield.ac.za" className="hover:text-white">apply@richfield.ac.za</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span>Bryanston Main Campus, 2 Edge Rd, Sandton, 2191</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => setActiveView('campuses')}
                  className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1"
                >
                  <span>Explore All 8 Campuses</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Legal Links Bar */}
      <div className="border-t border-slate-800 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            © 2026 Richfield Graduate Institute of Technology (Pty) Ltd. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-300">POPIA Compliance</a>
            <span>•</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-300">Terms & Conditions</a>
            <span>•</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-300">PAIA Manual</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
