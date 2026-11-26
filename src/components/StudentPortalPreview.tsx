import React, { useState } from 'react';
import { StudentPortalMock } from '../types';
import { 
  User, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Award, 
  DollarSign, 
  Library, 
  FileText, 
  ShieldCheck, 
  ArrowUpRight, 
  Bell, 
  LogOut,
  CreditCard,
  Download,
  AlertCircle
} from 'lucide-react';

interface StudentPortalPreviewProps {
  portalData: StudentPortalMock;
  darkMode: boolean;
  onExitPortal: () => void;
}

export const StudentPortalPreview: React.FC<StudentPortalPreviewProps> = ({
  portalData,
  darkMode,
  onExitPortal
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'assignments' | 'grades' | 'financials' | 'library'>('overview');
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [paidSuccess, setPaidSuccess] = useState(false);

  const handlePayTuition = () => {
    setPaidSuccess(true);
    setTimeout(() => {
      setPaidSuccess(false);
      setPayModalOpen(false);
    }, 2000);
  };

  return (
    <section id="student-portal-view" className={`min-h-screen py-10 transition-colors font-sans ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Portal Banner Header */}
        <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 transition-colors ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-400 text-white font-serif font-extrabold text-2xl flex items-center justify-center shadow-lg border-2 border-white/20">
              KV
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-slate-950" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold font-serif">{portalData.name}</h1>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-500 font-bold px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Active Student
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Student ID: <span className="font-mono font-bold text-sky-500">{portalData.studentId}</span> • {portalData.programme}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end text-xs border-t md:border-t-0 border-slate-200 dark:border-slate-800 pt-4 md:pt-0">
            <div className="text-center px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase text-slate-400 block font-bold">GPA</span>
              <span className="text-base font-bold text-sky-500 font-serif">{portalData.gpa} / 4.0</span>
            </div>

            <div className="text-center px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase text-slate-400 block font-bold">Account Balance</span>
              <span className="text-base font-bold text-emerald-500 font-mono">R{portalData.financialBalance.toFixed(2)}</span>
            </div>

            <button
              onClick={onExitPortal}
              className="px-3.5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-rose-500 hover:text-white font-bold text-xs transition-colors flex items-center gap-1.5"
              title="Exit Portal Preview"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit Preview</span>
            </button>
          </div>
        </div>

        {/* Portal Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200 dark:border-slate-800">
          {[
            { id: 'overview', label: 'Overview', icon: BookOpen },
            { id: 'schedule', label: 'Timetable', icon: Calendar },
            { id: 'assignments', label: 'Assignments', icon: FileText },
            { id: 'grades', label: 'Academic Grades', icon: Award },
            { id: 'financials', label: 'Financial Statement', icon: CreditCard },
            { id: 'library', label: 'Digital Library & LMS', icon: Library },
          ].map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 border ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                    : darkMode
                      ? 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in">
            
            {/* Today's Schedule Column */}
            <div className={`lg:col-span-7 p-6 rounded-3xl border shadow-lg space-y-4 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-sky-500 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> Today's Lecture Schedule
                </h3>
                <span className="text-xs text-slate-400">{portalData.currentSemester}</span>
              </div>

              <div className="space-y-3">
                {portalData.todaySchedule.map((slot, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-sky-500 font-bold">{slot.time}</span>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{slot.subject}</h4>
                      <p className="text-slate-500">{slot.lecturer}</p>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-300 font-semibold border border-sky-500/20">
                        {slot.room}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Assignments Column */}
            <div className={`lg:col-span-5 p-6 rounded-3xl border shadow-lg space-y-4 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Pending Submissions
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                {portalData.assignmentsDue.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-sky-500 font-bold">{a.courseCode}</span>
                      <h5 className="font-bold text-slate-900 dark:text-white">{a.title}</h5>
                      <span className="text-[10px] text-amber-500 font-semibold">Due: {a.dueDate}</span>
                    </div>

                    <span className={`px-2 py-0.5 text-[10px] rounded font-bold ${
                      a.status === 'Submitted'
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold font-serif">Weekly Academic Class Timetable</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {['Monday', 'Wednesday', 'Friday'].map((day) => (
                <div key={day} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="font-bold text-sky-500 uppercase">{day}</div>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">CLD201 Cloud Architecture</span>
                    <span className="text-[10px] text-slate-500">09:00 - 11:00 • Cisco Superlab</span>
                  </div>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">SWE201 Java Spring Boot</span>
                    <span className="text-[10px] text-slate-500">12:00 - 14:00 • Tech Auditorium 1</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ASSIGNMENTS */}
        {activeTab === 'assignments' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold font-serif">Coursework & Assignment Submissions</h3>
            <div className="space-y-3 text-xs">
              {portalData.assignmentsDue.map((a) => (
                <div key={a.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-sky-500 font-bold">{a.courseCode}</span>
                    <h4 className="font-bold text-sm">{a.title}</h4>
                    <p className="text-slate-500">Prescribed Lecturer: Dr. M. Naidoo • Deadline: {a.dueDate}</p>
                  </div>

                  <button className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs">
                    Upload Solution PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: GRADES */}
        {activeTab === 'grades' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold font-serif">Official Academic Record & Transcript</h3>
            <div className="space-y-3 text-xs">
              {portalData.recentGrades.map((g) => (
                <div key={g.courseCode} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-sky-500 font-bold">{g.courseCode}</span>
                    <h4 className="font-bold text-sm">{g.courseName}</h4>
                  </div>

                  <div className="text-right">
                    <span className="text-base font-extrabold text-emerald-500 font-serif block">{g.grade}</span>
                    <span className="text-[10px] text-slate-400">{g.percentage}% Final Score</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FINANCIALS */}
        {activeTab === 'financials' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold font-serif">Student Financial Statement</h3>
                <p className="text-xs text-slate-500">2026 Academic Fee Ledger</p>
              </div>

              <button
                onClick={() => setPayModalOpen(true)}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg flex items-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay Monthly Installment</span>
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border flex justify-between">
                <span>Tuition Fee Annual Billing (BSc IT Year 2)</span>
                <span className="font-mono font-bold">R42,500.00</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border flex justify-between text-emerald-500">
                <span>Payment Received (Deposit & Installment 1-5)</span>
                <span className="font-mono font-bold">- R42,500.00</span>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex justify-between text-sm font-bold">
                <span>Current Outstanding Balance Due:</span>
                <span className="font-mono text-emerald-400">R0.00</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: LIBRARY */}
        {activeTab === 'library' && (
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold font-serif">Prescribed Digital E-Textbooks & AWS Cloud Sandboxes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {[
                { title: 'AWS Cloud Practitioner Study Guide', author: 'AWS Academy Press', cert: 'AWS Certified' },
                { title: 'Cisco CCNA 200-301 Official Cert Guide', author: 'Cisco Press', cert: 'Cisco Certified' },
                { title: 'Java Software Engineering & Microservices', author: 'Richfield Tech Faculty', cert: 'Degree Module' },
              ].map((b, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-[10px] bg-sky-500/10 text-sky-500 font-bold px-2 py-0.5 rounded">{b.cert}</span>
                  <h4 className="font-bold text-sm leading-snug">{b.title}</h4>
                  <p className="text-[10px] text-slate-500">{b.author}</p>
                  <button className="w-full py-2 bg-slate-200 dark:bg-slate-800 font-bold text-xs rounded-xl mt-2 flex items-center justify-center gap-1">
                    <Download className="w-3.5 h-3.5" /> Read E-Book
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Pay Tuition Simulation Modal */}
      {payModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-2xl max-w-md w-full space-y-4 ${
            darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
          }`}>
            <h3 className="text-lg font-bold font-serif">Pay Richfield Monthly Installment</h3>
            <p className="text-xs text-slate-500">Secure Gateway via PayFast / EFT</p>

            {paidSuccess ? (
              <div className="py-6 text-center text-emerald-500 space-y-2">
                <CheckCircle2 className="w-12 h-12 mx-auto" />
                <div className="font-bold text-sm">Payment Successful!</div>
                <p className="text-xs text-slate-400">Receipt sent to your student email.</p>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold block mb-1">Amount to Pay (ZAR)</label>
                  <input
                    type="text"
                    defaultValue="R3,850.00"
                    className={`w-full p-3 rounded-xl border font-mono font-bold ${
                      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setPayModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 font-bold"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handlePayTuition}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold shadow-lg"
                  >
                    Confirm Payment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
