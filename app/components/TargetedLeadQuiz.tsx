"use client";

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Star,
  Sparkles,
  Lock,
  Phone,
  Mail,
  User,
  MapPin,
  Clock,
  Check
} from "lucide-react";

export type FunnelType = "first-home" | "investment" | "healthcare";

interface QuizOption {
  label: string;
  sub?: string;
}

interface QuizStep {
  id: string;
  question: string;
  subtitle?: string;
  options: QuizOption[];
}

interface TargetedLeadQuizProps {
  funnelType: FunnelType;
  className?: string;
}

// 1. FIRST HOME BUYERS QUESTIONS
const FIRST_HOME_STEPS: QuizStep[] = [
  {
    id: "target_price",
    question: "What is your target property price?",
    subtitle: "Select the price range you're looking to purchase in",
    options: [
      { label: "Under $600,000", sub: "Qualifies for maximum state stamp duty concessions" },
      { label: "$600,000 – $800,000", sub: "Most popular Australian first home range" },
      { label: "$800,000 – $1,000,000", sub: "Eligible for First Home Guarantee (5% deposit)" },
      { label: "$1,000,000 – $1,500,000", sub: "Competitive high-borrowing lender tiers" },
      { label: "$1,500,000+", sub: "Premium & bespoke executive lending" },
    ],
  },
  {
    id: "deposit_saved",
    question: "How much deposit do you have saved?",
    subtitle: "Including savings, genuine gifts, or government guarantee eligibility",
    options: [
      { label: "Under $30,000", sub: "Explore 5% Deposit / First Home Guarantee Scheme" },
      { label: "$30,000 – $60,000", sub: "5%–10% deposit range with low/no LMI options" },
      { label: "$60,000 – $100,000", sub: "10%+ deposit with tier-one rate discounts" },
      { label: "$100,000 – $150,000+", sub: "Strong 15%–20% equity position" },
      { label: "Using Family Guarantee", sub: "0% deposit required with parental security" },
    ],
  },
  {
    id: "household_income",
    question: "What is your gross annual household income?",
    subtitle: "Before tax income (including combined partner income if purchasing together)",
    options: [
      { label: "Under $80,000", sub: "Single applicant base" },
      { label: "$80,000 – $130,000", sub: "Standard single or dual modest income" },
      { label: "$130,000 – $190,000", sub: "Average dual income / professional single" },
      { label: "$190,000 – $260,000", sub: "High borrowing capacity bracket" },
      { label: "$260,000+", sub: "Top tier borrowing capacity" },
    ],
  },
  {
    id: "employment_type",
    question: "What is your current employment type?",
    subtitle: "Lenders look closely at employment consistency to maximize borrowing",
    options: [
      { label: "Full-Time (PAYG)", sub: "Permanent full-time role (6+ months)" },
      { label: "Part-Time / Casual", sub: "Steady regular shifts or second jobs" },
      { label: "Self-Employed / Sole Trader", sub: "ABN holder (1–2+ years tax returns)" },
      { label: "Contractor / Agency", sub: "Rolling contracts or fixed term" },
    ],
  },
  {
    id: "residency_status",
    question: "What is your Australian residency status?",
    subtitle: "Helps us match you with lenders who approve your visa category",
    options: [
      { label: "Australian Citizen", sub: "Full access to all 40+ panel lenders" },
      { label: "Permanent Resident (PR)", sub: "Full access to standard domestic rates" },
      { label: "Eligible Visa (482, 485, Partner)", sub: "Specialist visa lending policies available" },
      { label: "New Zealand Citizen", sub: "Special trans-Tasman lending criteria" },
    ],
  },
  {
    id: "buying_timeline",
    question: "When are you planning to buy your first home?",
    subtitle: "This ensures our broker prioritizes your pre-approval timeline",
    options: [
      { label: "ASAP – In the next 30 days", sub: "Already looking at properties or need urgent pre-approval" },
      { label: "In 1 to 3 months", sub: "Getting pre-approved to make confident auction bids" },
      { label: "In 3 to 6 months", sub: "Preparing deposit and boosting borrowing capacity" },
      { label: "Just researching options", sub: "Want to know realistic borrowing numbers first" },
    ],
  },
];

// 2. INVESTMENT PROPERTY LOANS QUESTIONS
const INVESTMENT_STEPS: QuizStep[] = [
  {
    id: "ownership_status",
    question: "What is your current property situation?",
    subtitle: "Understanding your current equity gives you immediate buying power",
    options: [
      { label: "I own my home (with a mortgage)", sub: "Tap into accumulated equity without selling" },
      { label: "I own my home outright", sub: "Substantial 100% equity leverage available" },
      { label: "I already own 1+ investment properties", sub: "Portfolio expansion & cross-collateral review" },
      { label: "I rent / don't own property yet", sub: "First-time investor / 'Rentvesting' strategy" },
    ],
  },
  {
    id: "usable_equity",
    question: "Estimated usable equity or cash deposit?",
    subtitle: "Many investors fund 100% of purchase + costs using home equity",
    options: [
      { label: "Under $50,000", sub: "Great for regional high-yield entry points" },
      { label: "$50,000 – $100,000", sub: "Sufficient for $400K–$500K purchase with 10% deposit" },
      { label: "$100,000 – $200,000", sub: "Ideal for 20% deposit to avoid LMI on $600K–$800K property" },
      { label: "$200,000 – $400,000+", sub: "Enables multiple acquisitions or blue-chip metro assets" },
      { label: "Not sure – need an equity assessment", sub: "We'll run a free bank desktop valuation for you" },
    ],
  },
  {
    id: "target_price",
    question: "What is your target investment purchase price?",
    subtitle: "Select the price bracket you want to acquire",
    options: [
      { label: "Under $500,000", sub: "Focus on high cashflow & strong rental yields" },
      { label: "$500,000 – $750,000", sub: "Balanced capital growth and gross yields" },
      { label: "$750,000 – $1,000,000", sub: "Prime suburban metro growth corridors" },
      { label: "$1,000,000 – $1,500,000+", sub: "Tier-one inner-city & premium locations" },
    ],
  },
  {
    id: "household_income",
    question: "What is your gross annual household income?",
    subtitle: "Lenders will also count 70%–90% of your projected rental income",
    options: [
      { label: "Under $100,000", sub: "Entry investor tier" },
      { label: "$100,000 – $160,000", sub: "Strong servicing when paired with rental income" },
      { label: "$160,000 – $240,000", sub: "High borrowing flexibility across major banks" },
      { label: "$240,000+", sub: "Maximum borrowing & multi-property portfolio support" },
    ],
  },
  {
    id: "primary_strategy",
    question: "What is your primary investment goal?",
    subtitle: "We structure your loan (interest-only vs P&I, offset accounts) to match",
    options: [
      { label: "Long-term Capital Growth", sub: "Targeting high historical land value appreciation" },
      { label: "Positive Cashflow & High Rental Yield", sub: "Properties that generate surplus income each month" },
      { label: "Tax Optimization & Negative Gearing", sub: "Offsetting personal PAYG tax with investment deductions" },
      { label: "Build a Scalable Property Portfolio", sub: "Structuring finance correctly so borrowing never caps out" },
    ],
  },
  {
    id: "buying_timeline",
    question: "When are you looking to purchase?",
    subtitle: "Get your equity released and pre-approval ready before auction day",
    options: [
      { label: "Immediately (0 – 30 days)", sub: "Active in the market or pre-auction prep" },
      { label: "In 1 to 3 months", sub: "Releasing equity and organizing pre-approval" },
      { label: "In 3 to 6 months", sub: "Reviewing strategy and shortlisting target suburbs" },
      { label: "Just exploring equity & borrowing numbers", sub: "Curious how much my property equity is worth" },
    ],
  },
];

// 3. HEALTHCARE PROFESSIONALS HOME LOAN QUESTIONS
const HEALTHCARE_STEPS: QuizStep[] = [
  {
    id: "profession",
    question: "What is your healthcare profession?",
    subtitle: "Australian banks offer exclusive Medico policies with waived LMI up to 90%–95%",
    options: [
      { label: "Registered Nurse / Midwife", sub: "Special lender packages recognizing 100% overtime & penalty rates" },
      { label: "Doctor / Medical Specialist / GP", sub: "Up to 90%–95% LVR with $0 LMI waiver + discounted interest rates" },
      { label: "Dentist / Dental Specialist", sub: "Access to elite commercial & residential medico pricing" },
      { label: "Pharmacist / Veterinarian", sub: "Recognized professional tier with waiver privileges" },
      { label: "Allied Health (Physio, Psych, OT, Radiographer)", sub: "Selected banks offering 90% no-LMI policies" },
    ],
  },
  {
    id: "loan_purpose",
    question: "What is your primary loan objective?",
    subtitle: "Our medical finance brokers customize the application to your exact scenario",
    options: [
      { label: "First Home Buyer (No LMI)", sub: "Buy with only 5%–10% deposit and save up to $30K+ on LMI" },
      { label: "Upgrading / Buying Next Home", sub: "Higher borrowing limits with specialized doctor/nurse policies" },
      { label: "Investing in Property", sub: "Utilize medical tax advantages and interest-only structures" },
      { label: "Refinancing Existing Home Loan", sub: "Slash existing interest rates with exclusive medico rate tiers" },
    ],
  },
  {
    id: "deposit_equity",
    question: "What deposit or usable equity do you have?",
    subtitle: "Remember: Medico policy allows up to 90%–95% loan size with NO Lenders Mortgage Insurance",
    options: [
      { label: "5% – 10% (Looking for 90%–95% No LMI)", sub: "Keep cash in your pocket while buying faster" },
      { label: "10% – 15%", sub: "Standard medical entry tier with maximum interest discounts" },
      { label: "20%+", sub: "Optimal loan-to-value ratio with rock-bottom rates" },
      { label: "Equity from another property", sub: "Release equity to cover 100% of purchase costs" },
    ],
  },
  {
    id: "income_structure",
    question: "How is your healthcare income structured?",
    subtitle: "Standard bank calculators ignore overtime; our specialist lenders count 100%",
    options: [
      { label: "Base Salary + Overtime / Penalty Rates / Allowances", sub: "We use lenders that count 100% of shift penalties & OT" },
      { label: "Standard Base PAYG Salary Only", sub: "Simple permanent salaried employee" },
      { label: "Locum / Contract Doctor or Nurse", sub: "Specialist locum policies accepting shorter contract histories" },
      { label: "Private Practice Owner / Self-Employed", sub: "Company or Trust financials with bespoke tax deductions" },
    ],
  },
  {
    id: "household_income",
    question: "What is your annual gross household income?",
    subtitle: "Include combined partner income if purchasing jointly",
    options: [
      { label: "Under $100,000", sub: "Early career / graduate nurse or allied health" },
      { label: "$100,000 – $180,000", sub: "Experienced RN, Clinical Nurse Specialist or Doctor in training" },
      { label: "$180,000 – $300,000", sub: "Senior Registrar, GP, Practice Pharmacist or dual medical couple" },
      { label: "$300,000+", sub: "Specialist Surgeon, Consultant, or Practice Principal" },
    ],
  },
  {
    id: "buying_timeline",
    question: "When are you looking to secure finance?",
    subtitle: "We fast-track medical applications with dedicated priority broker desks",
    options: [
      { label: "Urgent (0 – 30 days)", sub: "Already looking at contracts or settlement approaching" },
      { label: "In 1 to 3 months", sub: "Arranging pre-approval before hospital rotation or move" },
      { label: "In 3 to 6 months", sub: "Building deposit and calculating exact borrowing numbers" },
      { label: "Just checking medico eligibility", sub: "Confirming if my profession qualifies for waived LMI" },
    ],
  },
];

const FUNNEL_CONFIG: Record<
  FunnelType,
  {
    badge: string;
    title: string;
    steps: QuizStep[];
    resultHeadline: string;
    typeKey: string;
  }
> = {
  "first-home": {
    badge: "🏠 First Home Loan Qualifier",
    title: "Check Your First Home Borrowing Power & Grants",
    steps: FIRST_HOME_STEPS,
    resultHeadline: "Your First Home Assessment is Ready!",
    typeKey: "first_home_buyers",
  },
  investment: {
    badge: "📈 Investment Property Loan Funnel",
    title: "Calculate Your Investment Borrowing & Usable Equity",
    steps: INVESTMENT_STEPS,
    resultHeadline: "Your Property Investment Assessment is Ready!",
    typeKey: "investment_property",
  },
  healthcare: {
    badge: "🩺 Healthcare Professionals Home Loan",
    title: "Check Your 90%–95% No-LMI Medico Benefits",
    steps: HEALTHCARE_STEPS,
    resultHeadline: "Your Medico Home Loan Assessment is Ready!",
    typeKey: "healthcare_professionals",
  },
};

export function TargetedLeadQuiz({ funnelType, className = "" }: TargetedLeadQuizProps) {
  const config = FUNNEL_CONFIG[funnelType];
  const steps = config.steps;
  const totalSteps = steps.length + 1; // +1 for Contact Capture Step

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    state: "NSW",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");

  const idPrefix = useId();

  // Progress percentage
  const progressPercent = Math.round(((currentStep + 1) / totalSteps) * 100);

  // Handle Option Click
  const handleSelectOption = (stepId: string, optionLabel: string) => {
    setAnswers((prev) => ({ ...prev, [stepId]: optionLabel }));
    // Auto advance after slight delay for visual feedback
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 180);
  };

  // Back step
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Validation
  const validateContact = () => {
    const err: Record<string, string> = {};
    if (!contact.name.trim()) {
      err.name = "Full name is required";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contact.email.trim() || !emailRegex.test(contact.email)) {
      err.email = "Please enter a valid email address";
    }
    const cleanPhone = contact.phone.replace(/[\s\-\(\)]/g, "");
    if (!cleanPhone || cleanPhone.length < 8) {
      err.phone = "Please enter a valid 10-digit Australian phone number";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;

    setSubmitting(true);
    setApiError("");

    try {
      // Format details message
      const answersSummary = Object.entries(answers)
        .map(([k, v]) => `${k.replace(/_/g, " ").toUpperCase()}: ${v}`)
        .join("\n");

      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: config.typeKey,
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone.trim(),
          state: contact.state,
          savings: answers.deposit_saved || answers.usable_equity || answers.deposit_equity || "N/A",
          income: answers.household_income || "N/A",
          message: `Targeted Funnel Lead: ${config.title}\n\nClient Answers:\n${answersSummary}`,
          details: `Funnel: ${funnelType} | Answers: ${JSON.stringify(answers)}`,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to submit assessment");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      console.error("Submission error:", err);
      const errorMessage = err instanceof Error ? err.message : "Failed to submit assessment. Please call us directly.";
      setApiError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // SUCCESS STATE
  if (submitted) {
    return (
      <div className={`bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-10 text-center ${className}`}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-emerald-100">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>
        <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-[11px] font-extrabold tracking-wider uppercase mb-3">
          Assessment Complete
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mb-3" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
          We&apos;re Reviewing Your Options!
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-6">
          Thank you, <strong className="text-[#0B1F3A]">{contact.name}</strong>. One of our senior credit specialists will call you at{" "}
          <strong className="text-[#0B1F3A]">{contact.phone}</strong> within 1 business hour to share your verified borrowing capacity, eligible grants, and lender rate options.
        </p>

        {/* What to expect next cards */}
        <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 text-left border border-slate-100 mb-6 space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">What happens next?</p>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#10A3EB] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
            <p className="text-xs text-slate-700"><strong>Comprehensive Scenario Analysis:</strong> We scan our panel of 40+ Australian lenders for your profile.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#10A3EB] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
            <p className="text-xs text-slate-700"><strong>Zero Credit Score Impact:</strong> Your credit file remains untouched and 100% confidential.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#10A3EB] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
            <p className="text-xs text-slate-700"><strong>Clear Options Presentation:</strong> We outline your maximum loan, lowest interest rates, and fee waivers.</p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-6 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600" /> FBAA Accredited</span>
          <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-[#2563EB]" /> 256-Bit Bank Level Encryption</span>
        </div>
      </div>
    );
  }

  const isContactStep = currentStep === steps.length;
  const currentStepData = steps[currentStep];

  return (
    <div className={`bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden flex flex-col ${className}`}>
      {/* Header bar: Badge + Progress Indicator */}
      <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-4 border-b border-slate-100 bg-gradient-to-b from-slate-50/50 to-white">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] bg-blue-50/80 px-3 py-1 rounded-full border border-blue-100/60">
            <Sparkles className="w-3.5 h-3.5" />
            {config.badge}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Step {currentStep + 1} of {totalSteps}
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#10A3EB] to-[#2563EB] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Main Body: Step Questions or Contact Step */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!isContactStep ? (
            <motion.div
              key={`step-${currentStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 sm:space-y-5"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B1F3A] leading-tight" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                  {currentStepData.question}
                </h3>
                {currentStepData.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">{currentStepData.subtitle}</p>
                )}
              </div>

              {/* Options Grid */}
              <div className="space-y-2.5 sm:space-y-3 pt-1">
                {currentStepData.options.map((opt, i) => {
                  const isSelected = answers[currentStepData.id] === opt.label;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSelectOption(currentStepData.id, opt.label)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                        isSelected
                          ? "border-[#2563EB] bg-blue-50/70 text-[#0B1F3A] shadow-sm ring-2 ring-[#2563EB]/20"
                          : "border-slate-200/90 bg-white hover:border-[#10A3EB] hover:bg-sky-50/30 text-slate-800"
                      }`}
                    >
                      <div className="pr-3">
                        <span className={`block text-sm sm:text-[15px] font-bold leading-snug ${isSelected ? "text-[#0B1F3A]" : "text-slate-800 group-hover:text-[#0B1F3A]"}`}>
                          {opt.label}
                        </span>
                        {opt.sub && (
                          <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed">
                            {opt.sub}
                          </span>
                        )}
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                            : "border-slate-300 group-hover:border-[#10A3EB] bg-white"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="contact-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Almost Done!
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B1F3A] leading-tight" style={{ fontFamily: "var(--font-montserrat), sans-serif" }}>
                  {config.resultHeadline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Enter your details to receive your customized borrowing capacity and best lender comparison.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
                {apiError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                    {apiError}
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label htmlFor={`${idPrefix}-name`} className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id={`${idPrefix}-name`}
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={contact.name}
                      onChange={(e) => {
                        setContact((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition ${
                        errors.name ? "border-red-400 bg-red-50/20" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor={`${idPrefix}-email`} className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id={`${idPrefix}-email`}
                      type="email"
                      placeholder="e.g. sarah@example.com"
                      value={contact.email}
                      onChange={(e) => {
                        setContact((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition ${
                        errors.email ? "border-red-400 bg-red-50/20" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}
                </div>

                {/* Phone & State Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`${idPrefix}-phone`} className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id={`${idPrefix}-phone`}
                        type="tel"
                        placeholder="0400 000 000"
                        value={contact.phone}
                        onChange={(e) => {
                          setContact((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                        }}
                        className={`w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition ${
                          errors.phone ? "border-red-400 bg-red-50/20" : "border-slate-200"
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-state`} className="block text-xs font-bold text-slate-700 mb-1">
                      State / Territory
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <select
                        id={`${idPrefix}-state`}
                        value={contact.state}
                        onChange={(e) => setContact((prev) => ({ ...prev, state: e.target.value }))}
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition appearance-none cursor-pointer"
                      >
                        <option value="NSW">NSW (New South Wales)</option>
                        <option value="VIC">VIC (Victoria)</option>
                        <option value="QLD">QLD (Queensland)</option>
                        <option value="WA">WA (Western Australia)</option>
                        <option value="SA">SA (South Australia)</option>
                        <option value="ACT">ACT (Canberra)</option>
                        <option value="TAS">TAS (Tasmania)</option>
                        <option value="NT">NT (Northern Territory)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Submit CTA Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#10A3EB] via-[#2563EB] to-[#0B1F3A] hover:opacity-95 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing 40+ Lenders...
                    </span>
                  ) : (
                    <>
                      <span>Get My Free Assessment Results</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom controls: Back Button + Trust Micro-Copy */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
          {currentStep > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className="text-xs font-bold text-slate-500 hover:text-[#0B1F3A] flex items-center gap-1.5 transition py-1 px-2 -ml-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          ) : (
            <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> Takes 60 seconds
            </span>
          )}

          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-emerald-600" /> No credit impact
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" /> 100% Free
            </span>
          </div>
        </div>
      </div>

      {/* Trust Footer Strip */}
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-bold text-slate-700">4.9/5 Rating</span>
          <span className="text-slate-500">(500+ Australian Families)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Panel of 40+ Lenders</span>
        </div>
      </div>
    </div>
  );
}
