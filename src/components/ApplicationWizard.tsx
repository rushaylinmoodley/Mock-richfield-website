import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Programme, Campus, ApplicationFormData } from '../types';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  UploadCloud, 
  FileCheck, 
  ShieldCheck, 
  User, 
  BookOpen, 
  Building, 
  X,
  Printer,
  Copy
} from 'lucide-react';

interface ApplicationWizardProps {
  programmes: Programme[];
  campuses: Campus[];
  darkMode: boolean;
  prefilledProgrammeId?: string;
  prefilledCampusId?: string;
  onClose: () => void;
}

export const ApplicationWizard: React.FC<ApplicationWizardProps> = ({
  programmes,
  campuses,
  darkMode,
  prefilledProgrammeId,
  prefilledCampusId,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Form State
  const [formData, setFormData] = useState<ApplicationFormData>({
    firstName: '',
    lastName: '',
    idNumber: '',
    dateOfBirth: '2005-04-12',
    gender: 'Male',
    email: '',
    phone: '',
    address: '128 Jan Smuts Ave',
    city: 'Johannesburg',
    postalCode: '2196',
    nationality: 'South African',
    highSchool: 'Parktown High School',
    matricYear: '2025',
    mathsType: 'Pure Maths',
    apsScore: 28,
    faculty: 'IT',
    programmeId: prefilledProgrammeId || programmes[0]?.id || 'bsc-it',
    campusId: prefilledCampusId || campuses[0]?.id || 'bryanston',
    studyMode: 'Full-Time (On-Campus)',
    paymentPreference: 'Monthly Installments',
    agreedTerms: false
  });

  const [idFileUploaded, setIdFileUploaded] = useState(false);
  const [matricFileUploaded, setMatricFileUploaded] = useState(false);

  const updateField = (field: keyof ApplicationFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedTerms) {
      alert("Please accept the academic terms & conditions to proceed.");
      return;
    }

    setIsSubmitting(true);
    try {
      const selectedProg = programmes.find((p) => p.id === formData.programmeId);
      const selectedCamp = campuses.find((c) => c.id === formData.campusId);

      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          idNumber: formData.idNumber,
          email: formData.email,
          phone: formData.phone,
          programme: selectedProg?.title || formData.programmeId,
          studyMode: formData.studyMode,
          campus: selectedCamp?.name || formData.campusId
        })
      });

      const data = await res.json();
      setSubmissionResult(data);
      setCurrentStep(5); // Success step

      // Trigger Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log("Confetti trigger failed quietly", err);
      }
    } catch (err) {
      console.error("Submission failed", err);
      alert("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyRefToClipboard = (ref: string) => {
    navigator.clipboard.writeText(ref);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className={`relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl border ${
        darkMode ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
      }`}>
        
        {/* Header Bar */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-inherit z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold font-serif text-lg shadow-md">
              R
            </div>
            <div>
              <h2 className="text-lg font-bold">2026 Richfield Online Application</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Official Admissions & Registration Portal</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {currentStep < 5 && (
          <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Step {currentStep} of 4: {
                currentStep === 1 ? 'Personal Information' :
                currentStep === 2 ? 'Academic History' :
                currentStep === 3 ? 'Programme & Campus' : 'Documents & Terms'
              }
            </span>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-6 h-1.5 rounded-full transition-all ${
                    s === currentStep
                      ? 'bg-sky-500 font-bold'
                      : s < currentStep
                        ? 'bg-emerald-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {/* STEP 1: PERSONAL INFO */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-base font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4" /> Personal & Identity Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold block mb-1">First Name(s) *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    placeholder="e.g. Thabo Sibusiso"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Last Name / Surname *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    placeholder="e.g. Mokoena"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">SA ID Number or Passport *</label>
                  <input
                    type="text"
                    required
                    value={formData.idNumber}
                    onChange={(e) => updateField('idNumber', e.target.value)}
                    placeholder="e.g. 0504125890082"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="e.g. thabo.m@gmail.com"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Cellular Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g. 082 123 4567"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">City / Region *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Johannesburg"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => {
                    if (!formData.firstName || !formData.email || !formData.phone) {
                      alert("Please complete required personal details (First Name, Email, Phone).");
                      return;
                    }
                    setCurrentStep(2);
                  }}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <span>Continue to Academic History</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ACADEMIC HISTORY */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-base font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Academic & Matric Credentials
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold block mb-1">High School Name *</label>
                  <input
                    type="text"
                    value={formData.highSchool}
                    onChange={(e) => updateField('highSchool', e.target.value)}
                    placeholder="e.g. Parktown Boys High"
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Matric Completion Year *</label>
                  <select
                    value={formData.matricYear}
                    onChange={(e) => updateField('matricYear', e.target.value)}
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <option value="2025">2025 (Writing / Written)</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022 or earlier</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">Mathematics Subject Type *</label>
                  <select
                    value={formData.mathsType}
                    onChange={(e) => updateField('mathsType', e.target.value)}
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <option value="Pure Maths">Pure Mathematics</option>
                    <option value="Mathematical Literacy">Mathematical Literacy</option>
                    <option value="Technical Maths">Technical Mathematics</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold block mb-1">APS Score (Admission Point Score) *</label>
                  <input
                    type="number"
                    min="14"
                    max="48"
                    value={formData.apsScore}
                    onChange={(e) => updateField('apsScore', Number(e.target.value))}
                    className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                  <span className="text-[10px] text-slate-400">Bachelor Degree APS requirement = 24+</span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <span>Select Programme & Campus</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PROGRAMME & CAMPUS SELECTION */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-base font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2">
                <Building className="w-4 h-4" /> Programme & Campus Choice
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold block mb-1">Select Chosen Qualification *</label>
                  <select
                    value={formData.programmeId}
                    onChange={(e) => updateField('programmeId', e.target.value)}
                    className={`w-full p-3.5 rounded-xl border font-bold text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    {programmes.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.qualificationLevel} • NQF {p.nqfLevel})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold block mb-1">Preferred Campus Location *</label>
                    <select
                      value={formData.campusId}
                      onChange={(e) => updateField('campusId', e.target.value)}
                      className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      {campuses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.city})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Study Mode *</label>
                    <select
                      value={formData.studyMode}
                      onChange={(e) => updateField('studyMode', e.target.value)}
                      className={`w-full p-3 rounded-xl border font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="Full-Time (On-Campus)">Full-Time (On-Campus)</option>
                      <option value="Distance / Online">Distance / Online</option>
                      <option value="Blended Learning">Blended Learning</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <span>Upload Documents & Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: DOCUMENT UPLOAD & AGREEMENT */}
          {currentStep === 4 && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in">
              <h3 className="text-base font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-4 h-4" /> Document Verification & Agreement
              </h3>

              {/* Upload Dropzones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div 
                  onClick={() => setIdFileUploaded(true)}
                  className={`p-5 rounded-2xl border-2 border-dashed cursor-pointer text-center transition-all ${
                    idFileUploaded
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : darkMode ? 'border-slate-800 bg-slate-950 hover:border-slate-700' : 'border-slate-300 bg-slate-50 hover:border-slate-400'
                  }`}
                >
                  {idFileUploaded ? (
                    <div className="space-y-1 text-emerald-500">
                      <CheckCircle2 className="w-8 h-8 mx-auto" />
                      <div className="font-bold">Certified_ID_Copy.pdf</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Verified & Attached</div>
                    </div>
                  ) : (
                    <div className="space-y-1 text-slate-500">
                      <UploadCloud className="w-8 h-8 mx-auto text-sky-500" />
                      <div className="font-bold text-slate-800 dark:text-slate-200">Upload Certified ID / Passport</div>
                      <div className="text-[10px]">PDF, PNG or JPG (Max 5MB)</div>
                    </div>
                  )}
                </div>

                <div 
                  onClick={() => setMatricFileUploaded(true)}
                  className={`p-5 rounded-2xl border-2 border-dashed cursor-pointer text-center transition-all ${
                    matricFileUploaded
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : darkMode ? 'border-slate-800 bg-slate-950 hover:border-slate-700' : 'border-slate-300 bg-slate-50 hover:border-slate-400'
                  }`}
                >
                  {matricFileUploaded ? (
                    <div className="space-y-1 text-emerald-500">
                      <CheckCircle2 className="w-8 h-8 mx-auto" />
                      <div className="font-bold">Matric_Statement_Results.pdf</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400">Verified & Attached</div>
                    </div>
                  ) : (
                    <div className="space-y-1 text-slate-500">
                      <UploadCloud className="w-8 h-8 mx-auto text-sky-500" />
                      <div className="font-bold text-slate-800 dark:text-slate-200">Upload Matric Results</div>
                      <div className="text-[10px]">Grade 11 / Grade 12 Statement</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreedTerms}
                    onChange={(e) => updateField('agreedTerms', e.target.checked)}
                    className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    I declare that all information supplied is true and correct. I accept the academic and financial regulations of Richfield Graduate Institute of Technology (Pty) Ltd.
                  </span>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 bg-gradient-to-r from-sky-400 via-sky-500 to-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Application...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-blue-900" />
                      <span>Submit Application Now</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: SUCCESS ACKNOWLEDGEMENT */}
          {currentStep === 5 && submissionResult && (
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-300 py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-400/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest block mb-1">
                  Application Successfully Received
                </span>
                <h3 className="text-2xl font-extrabold font-serif">
                  Welcome to Richfield, {formData.firstName}!
                </h3>
              </div>

              {/* Reference Box */}
              <div className="p-6 rounded-2xl bg-slate-950 text-white border border-sky-500/30 max-w-md mx-auto space-y-3 shadow-2xl">
                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Official Reference Number
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-mono font-extrabold text-sky-300 tracking-wider">
                    {submissionResult.applicationNumber}
                  </span>
                  <button
                    onClick={() => copyRefToClipboard(submissionResult.applicationNumber)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Copy Reference Number"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copiedRef && <div className="text-[10px] text-emerald-400">Copied to clipboard!</div>}
              </div>

              {/* Next Steps List */}
              <div className="max-w-md mx-auto text-left bg-slate-50 dark:bg-slate-950/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-2">
                  What Happens Next:
                </div>
                {submissionResult.details?.nextSteps.map((step: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <span className="font-mono text-sky-500 font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Print Application Slip
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
                >
                  Return to Richfield Portal
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
