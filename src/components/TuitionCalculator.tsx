import React, { useState } from 'react';
import { Programme } from '../types';
import { 
  Calculator, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  HelpCircle,
  CreditCard,
  Building,
  Award
} from 'lucide-react';

interface TuitionCalculatorProps {
  programmes: Programme[];
  darkMode: boolean;
  onApplyWithPlan: (programmeId: string, paymentPref: string) => void;
}

export const TuitionCalculator: React.FC<TuitionCalculatorProps> = ({
  programmes,
  darkMode,
  onApplyWithPlan
}) => {
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<string>(programmes[0]?.id || 'bsc-it');
  const [studyMode, setStudyMode] = useState<'On-Campus' | 'Online'>('On-Campus');
  const [paymentOption, setPaymentOption] = useState<'Upfront' | 'Monthly' | 'Scholarship'>('Monthly');
  const [matricAps, setMatricAps] = useState<number>(28);

  const selectedProg = programmes.find((p) => p.id === selectedProgrammeId) || programmes[0];

  // Calculations
  const baseAnnual = selectedProg.tuitionFees.upfrontAnnual;
  const onlineDiscount = studyMode === 'Online' ? 0.15 : 0; // 15% off online
  const upfrontDiscount = paymentOption === 'Upfront' ? 0.10 : 0; // 10% off upfront
  
  // Scholarship calculation (APS >= 32 gets 25% bursary, APS >= 36 gets 40% bursary)
  let scholarshipDiscount = 0;
  if (paymentOption === 'Scholarship') {
    if (matricAps >= 36) scholarshipDiscount = 0.40;
    else if (matricAps >= 32) scholarshipDiscount = 0.25;
    else if (matricAps >= 28) scholarshipDiscount = 0.15;
  }

  const totalDiscountPercent = onlineDiscount + (paymentOption === 'Upfront' ? upfrontDiscount : scholarshipDiscount);
  const finalAnnualTotal = Math.round(baseAnnual * (1 - totalDiscountPercent));
  const deposit = selectedProg.tuitionFees.deposit;
  const monthlyInstallment = Math.round((finalAnnualTotal - deposit) / 10);
  const totalSaved = Math.round(baseAnnual - finalAnnualTotal);

  return (
    <section id="tuition-calculator-section" className={`py-16 transition-colors font-sans ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider border border-emerald-500/20">
            <Calculator className="w-3.5 h-3.5" /> Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            Interactive Tuition & Bursary Calculator
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Calculate your exact monthly payments, early settlement discounts, and merit bursaries with zero hidden fees.
          </p>
        </div>

        {/* Calculator Grid Box */}
        <div className="rounded-3xl border shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 glass-card">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            
            {/* Step 1: Select Qualification */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 block">
                1. Select Qualification
              </label>
              <select
                value={selectedProgrammeId}
                onChange={(e) => setSelectedProgrammeId(e.target.value)}
                className={`w-full p-3.5 rounded-xl font-bold text-sm border focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                {programmes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.qualificationLevel} • {p.durationYears} yrs)
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Study Mode Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 block">
                2. Choose Study Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStudyMode('On-Campus')}
                  className={`p-3.5 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-2 ${
                    studyMode === 'On-Campus'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <Building className="w-4 h-4" />
                  <span>On-Campus (Full Time)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyMode('Online')}
                  className={`p-3.5 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-2 ${
                    studyMode === 'Online'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  <span>Distance / Online (15% Off)</span>
                </button>
              </div>
            </div>

            {/* Step 3: Payment Schedule Preference */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 block">
                3. Payment Plan
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentOption('Monthly')}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    paymentOption === 'Monthly'
                      ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  10 Monthly Installments
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentOption('Upfront')}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    paymentOption === 'Upfront'
                      ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  Upfront (10% Off)
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentOption('Scholarship')}
                  className={`p-3 rounded-xl text-xs font-bold border text-center transition-all ${
                    paymentOption === 'Scholarship'
                      ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md'
                      : darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-300'
                        : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  Merit Bursary
                </button>
              </div>
            </div>

            {/* Merit Bursary Slider (Visible when Scholarship selected) */}
            {paymentOption === 'Scholarship' && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Award className="w-4 h-4" /> Enter Your Matric APS Score:
                  </span>
                  <span className="text-sm font-mono text-amber-500 font-extrabold">{matricAps} Points</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="42"
                  value={matricAps}
                  onChange={(e) => setMatricAps(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
                <div className="text-[11px] text-slate-600 dark:text-slate-400 flex justify-between">
                  <span>APS 28: 15% Bursary</span>
                  <span>APS 32: 25% Bursary</span>
                  <span>APS 36+: 40% Bursary</span>
                </div>
              </div>
            )}

            {/* Inclusions Note */}
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Includes all prescribed e-textbooks & course materials</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Includes AWS & Cisco official certification vouchers</span>
              </div>
            </div>

          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 text-white flex flex-col justify-between space-y-6">
            
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-1">
                Estimated Fee Summary
              </span>
              <h3 className="text-xl font-bold font-serif mb-6">
                {selectedProg.title}
              </h3>

              <div className="space-y-4 border-t border-slate-800 pt-4">
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Standard Annual Tuition:</span>
                  <span className="line-through text-slate-500 font-mono">R{baseAnnual.toLocaleString()}</span>
                </div>

                {totalSaved > 0 && (
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                    <span>Total Discount Savings:</span>
                    <span>- R{totalSaved.toLocaleString()} ({(totalDiscountPercent * 100).toFixed(0)}% Off)</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-semibold text-slate-300">Net Adjusted Annual Fee:</span>
                  <span className="text-2xl font-extrabold text-sky-300 font-serif">R{finalAnnualTotal.toLocaleString()}</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Initial Deposit:</span>
                    <span className="font-bold font-mono">R{deposit.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>10 Monthly Payments:</span>
                    <span className="font-bold text-emerald-400 font-mono text-sm">R{monthlyInstallment.toLocaleString()} / mo</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Action CTA */}
            <div className="space-y-3">
              <button
                onClick={() => onApplyWithPlan(selectedProg.id, paymentOption)}
                className="w-full py-3.5 px-4 rounded-xl font-extrabold text-xs text-slate-950 bg-gradient-to-r from-sky-300 to-emerald-300 hover:from-sky-200 hover:to-emerald-200 shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-blue-900" />
                <span>Apply Online With This Payment Plan</span>
                <ArrowRight className="w-4 h-4 text-blue-900" />
              </button>

              <p className="text-[10px] text-slate-400 text-center">
                Payment preferences can be updated during final registration.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
