"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CheckCircle,
  ShieldCheck,
  Star,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Stethoscope,
  Activity,
  HeartPulse,
  Syringe,
  ArrowRight,
  ShieldAlert,
  Percent,
  Clock
} from "lucide-react";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SiteFooter } from "@/app/components/SiteFooter";
import { LenderPanelSection } from "@/app/components/LenderPanelSection";
import { TestimonialSection } from "@/app/components/TestimonialSection";
import { TargetedLeadQuiz } from "@/app/components/TargetedLeadQuiz";

const HEALTHCARE_FAQS = [
  {
    q: "How does the No LMI (Lenders Mortgage Insurance) waiver work for medical professionals?",
    a: "Select Australian banks recognize healthcare workers as low-risk, high-stability borrowers. Because of this, participating lenders waive Lenders Mortgage Insurance on loans up to 90% or 95% of the property value for eligible medical professionals (including Registered Nurses, Doctors, Dentists, Pharmacists, and Allied Health workers). This can save you anywhere from $12,000 to over $35,000 in upfront non-refundable insurance fees.",
  },
  {
    q: "Do lenders count 100% of my overtime, night shift, and weekend penalty rates?",
    a: "Standard retail bank branches often shade overtime and penalties down to 50% or 80%, which dramatically reduces your borrowing power. At Mortgage Xperts, we place healthcare workers with specialized lenders on our 40+ panel that recognize 100% of your regular overtime, shift allowances, and weekend penalties, unlocking substantially higher loan amounts.",
  },
  {
    q: "Which healthcare professions are eligible for special medico home loan policies?",
    a: "Eligible professions include Doctors (GPs, Surgeons, Registrars, Specialists), Dentists & Orthodontists, Registered Nurses (RNs, Midwives, Nurse Practitioners), Pharmacists, Veterinarians, and Allied Health specialists (Physiotherapists, Radiographers, Occupational Therapists, Clinical Psychologists, Podiatrists, and Speech Pathologists).",
  },
  {
    q: "I am working on a locum, contract, or rotating hospital placement. Can I still qualify?",
    a: "Yes! Many healthcare workers rotate between hospitals, take locum shifts, or work on fixed-term health service contracts. We work with lenders that have flexible criteria for medical locums and agency staff with as little as 3 to 6 months of employment history.",
  },
  {
    q: "Does this special service cost anything extra?",
    a: "No, our mortgage broking service is 100% free for healthcare professionals. We negotiate directly with the banks on your behalf and are paid by the chosen lender upon settlement. You receive priority service and bespoke rate discounts at zero personal cost.",
  },
];

export function ClientPage({ settings }: { settings: Record<string, string> }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToQuiz = () => {
    const el = document.getElementById("lead-quiz-container");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans">
      {/* Leak-free Landing Header */}
      <SiteHeader settings={settings} noNavigation={true} hidePhone={true} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/25 to-[#F8FAFC] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-100">
          {/* Subtle Background Glows */}
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-100/20 rounded-full blur-[140px] pointer-events-none -z-10" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[130px] pointer-events-none -z-10" />

          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Pitch & Trust Proof */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 shadow-xs">
                  <Stethoscope className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-[#2563EB] text-xs font-black uppercase tracking-wider">
                    Healthcare Professionals Home Loans
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Borrow Up To 90%–95% With{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10A3EB] to-[#2563EB]">
                    $0 Lenders Mortgage Insurance.
                  </span>
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                  Exclusive bank policy discounts for Australian nurses, doctors, pharmacists, and allied health staff. Buy your dream home or investment property faster with minimal deposit and zero LMI.
                </p>

                {/* Key Pillars */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Waived LMI (Up to 90%–95% LVR):</strong> Save $15,000 to $35,000+ in insurance costs.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>100% Shift Penalties & Overtime:</strong> We use banks that recognize your true take-home shifts, not discounted estimates.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Flexible Locum & Agency Criteria:</strong> Short-term contracts and hospital rotations fully accepted.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Dedicated Priority Turnarounds:</strong> Fast-tracked underwriting through specialist healthcare banking desks.
                    </span>
                  </div>
                </div>

                {/* Broker & Review Trust Badge */}
                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#10A3EB] shadow-sm bg-slate-100">
                      <Image
                        src="/images/aakash_new.png"
                        alt="Aakash KC - Principal Mortgage Broker"
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0B1F3A]">Aakash KC</p>
                      <p className="text-[11px] text-slate-500">Principal Advisor & FBAA Member</p>
                    </div>
                  </div>

                  <div className="h-8 w-px bg-slate-200 hidden sm:block" />

                  <div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      4.9/5 <span className="font-normal text-slate-500">(500+ Healthcare Families)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Lead Generation Quiz */}
              <div id="lead-quiz-container" className="lg:col-span-6">
                <TargetedLeadQuiz funnelType="healthcare" />
              </div>
            </div>
          </div>
        </section>

        {/* 40+ LENDER LOGOS MARQUEE */}
        <LenderPanelSection />

        {/* 3 STEPS FOR HEALTHCARE WORKERS */}
        <section className="py-16 md:py-24 bg-white border-y border-slate-100">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
            <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
              Effortless Financing
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              How We Fast-Track Your Medico Loan
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-12">
              Working irregular hospital shifts leaves you little time to visit bank branches. We handle everything around your schedule.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  1
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  60-Second Medico Assessment
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Tell us your healthcare profession, income structure, and target property. Instant assessment with zero credit file check.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  2
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Apply Medico LMI Waiver
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We verify your AHPRA or professional registration, unlock 90%–95% LVR with $0 LMI, and calculate 100% of overtime allowances.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  3
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Fast Pre-Approval Delivery
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Lenders prioritize medical applications. Receive formal pre-approval quickly so you can buy with total certainty.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ELIGIBLE PROFESSIONS BREAKDOWN */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                AHPRA & Recognized Professions
              </span>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Specialist Policies By Profession
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Each profession has specific bank credit matrices. We match your career with the lender offering the highest leverage and lowest rates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#10A3EB] flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Nurses & Midwives</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  100% recognition of overtime, penalty rates, and shift loadings. Special 90% LVR No LMI packages available across select lenders.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Doctors & Surgeons</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Borrow up to 95% LVR with $0 LMI. Borrowing limits up to $4.5M+ without restrictive genuine savings rules for interns to consultants.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Dentists & Pharmacists</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Full 90%–95% LMI waivers, discounted commercial practice lending, and high borrowing multipliers for practice owners and employees.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Syringe className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Allied Health Specialists</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Physiotherapists, Radiographers, Occupational Therapists, and Psychologists eligible for 90% No LMI with qualifying industry bodies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <TestimonialSection
          singleRow={true}
          badgeText="CUSTOMER REVIEWS"
          titleText="Over 500+ Australian Families Trusted Us"
          subtitleText="Read how our healthcare clients saved tens of thousands in LMI and secured pre-approval faster."
        />

        {/* FAQ ACCORDION SECTION */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                Frequently Asked Questions
              </span>
              <h2
                className="text-2xl sm:text-3xl font-black text-[#0B1F3A] mt-3"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Healthcare Home Loan Answers
              </h2>
            </div>

            <div className="space-y-3">
              {HEALTHCARE_FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className="border border-slate-200 rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-[#0B1F3A] hover:bg-slate-50 transition cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-[#2563EB]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA BANNER */}
        <section className="py-14 bg-gradient-to-r from-[#0B1F3A] via-[#102A4E] to-[#0B1F3A] text-white text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto px-6 relative z-10 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-[#38BDF8] text-xs font-black uppercase tracking-wider border border-blue-400/20">
              Healthcare Policy Check
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-white"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Check Your 90%–95% No LMI Medico Eligibility
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              Takes just 60 seconds. 100% free with no credit file check. Start your quiz now.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToQuiz}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#10A3EB] to-[#2563EB] text-white font-bold text-sm shadow-xl hover:opacity-95 transition cursor-pointer"
              >
                Start Healthcare Quiz <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <SiteFooter settings={settings} noNavigation={true} hideContactInfo={true} />
    </div>
  );
}
