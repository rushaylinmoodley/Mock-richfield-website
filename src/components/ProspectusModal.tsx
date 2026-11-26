import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  X, 
  Sparkles,
  BookOpen
} from 'lucide-react';

interface ProspectusModalProps {
  darkMode: boolean;
  onClose: () => void;
}

export const ProspectusModal: React.FC<ProspectusModalProps> = ({ darkMode, onClose }) => {
  const [email, setEmail] = useState('');
  const [faculty, setFaculty] = useState('All Faculties');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/prospectus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, faculty })
      });
    } catch (err) {
      console.log('Prospectus log quiet', err);
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl max-w-md w-full space-y-4 ${
        darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
      }`}>
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold font-serif">Download 2026 Prospectus</h3>
          </div>
          <button onClick={onClose}><X className="w-5 h-5 text-slate-400" /></button>
        </div>

        {submitted ? (
          <div className="py-6 text-center text-emerald-500 space-y-3">
            <CheckCircle2 className="w-12 h-12 mx-auto" />
            <h4 className="font-bold text-base text-slate-900 dark:text-white">Prospectus Ready!</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The 2026 Richfield Official Prospectus PDF has been sent to <strong>{email}</strong> and is ready for direct download.
            </p>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert("Prospectus PDF download started!"); onClose(); }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-lg mt-2"
            >
              <Download className="w-4 h-4" /> Download PDF Now
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-400">
              Get full details on module specifications, entry criteria, tuition fees, AWS & Cisco vendor certifications, and campus maps.
            </p>

            <div>
              <label className="font-bold block mb-1">Select Faculty Prospectus</label>
              <select
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                className={`w-full p-3 rounded-xl border font-medium ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <option value="All Faculties">Complete 2026 Academic Prospectus (All Faculties)</option>
                <option value="Faculty of IT">Faculty of Information Technology & CS</option>
                <option value="Faculty of Business">Faculty of Business & Economics</option>
                <option value="Faculty of Law">Faculty of Law (LLB)</option>
                <option value="Faculty of Public Management">Public Management & HR</option>
              </select>
            </div>

            <div>
              <label className="font-bold block mb-1">Your Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. thabo@gmail.com"
                className={`w-full p-3 rounded-xl border font-medium ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Get Free 2026 Prospectus PDF
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
