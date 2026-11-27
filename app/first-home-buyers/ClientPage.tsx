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
  Building2,
  Gift,
  Award,
  ArrowRight,
  TrendingUp,
  Percent
} from "lucide-react";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SiteFooter } from "@/app/components/SiteFooter";
import { LenderPanelSection } from "@/app/components/LenderPanelSection";
import { TestimonialSection } from "@/app/components/TestimonialSection";
import { TargetedLeadQuiz } from "@/app/components/TargetedLeadQuiz";

const FHB_FAQS = [
  {
    q: "How does the 5% First Home Guarantee Scheme work?",
    a: "The Australian Government's First Home Guarantee (FHBG) allows eligible first home buyers to purchase a home with as little as a 5% deposit without paying costly Lenders Mortgage Insurance (LMI). The government guarantees up to 15% of the loan value with participating lenders, saving you between $10,000 and $30,000+ in upfront fees.",
  },
  {
    q: "Are mortgage broker services 100% free for first home buyers?",
    a: "Yes! At Mortgage Xperts, our broker service is 100% free for residential home buyers. We are remunerated by the lender upon successful settlement of your loan. There are zero hidden fees, markups, or costs for you.",
  },
  {
    q: "Will taking this assessment affect my credit score?",
    a: "No. This preliminary 60-second assessment is strictly for calculating your borrowing capacity, grant eligibility, and suitable lender options. We do NOT run a hard credit check or lodge an inquiry on your credit file without your explicit written approval.",
  },
  {
    q: "How much stamp duty will I need to pay as a first home buyer?",
    a: "Most Australian states (including NSW, VIC, QLD, WA, and SA) offer generous stamp duty exemptions or steep concessions for first home buyers purchasing below specific thresholds (often up to $800,000). We calculate your exact state concessions during our initial consultation.",
  },
  {
    q: "Can I use gifted money from parents or family as a deposit?",
    a: "Yes! Many of our 40+ panel lenders accept genuine family gifts, inheritance, or family equity guarantor loans where parents provide security on their property so you can buy with $0 cash deposit.",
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
      {/* Leak-free Landing Header: Focused on quiz completion */}
      <SiteHeader settings={settings} noNavigation={true} hidePhone={true} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/30 to-[#F8FAFC] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-100">
          {/* Subtle Background Glows */}
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-200/25 rounded-full blur-[140px] pointer-events-none -z-10" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[130px] pointer-events-none -z-10" />

          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Pitch & Trust Proof */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 shadow-xs">
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-[#2563EB] text-xs font-black uppercase tracking-wider">
                    First Home Buyers Portal
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Buy Your First Home With As Little As{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10A3EB] to-[#2563EB]">
                    5% Deposit & $0 LMI.
                  </span>
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                  Stop renting and step onto the property ladder faster. Compare 40+ Australian banks, unlock government grants, and get an accurate assessment of your borrowing power in 60 seconds.
                </p>

                {/* Key Pillars */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>First Home Guarantee Access:</strong> Buy with 5% deposit and waive Lenders Mortgage Insurance.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Stamp Duty Concessions:</strong> Save up to $30,000+ through state-backed first home incentives.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Panel of 40+ Lenders:</strong> Compare Big 4 banks and specialist lenders for the lowest variable and fixed rates.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>100% Free Service:</strong> No broker fees, no obligations, and zero impact on your credit score.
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
                      4.9/5 <span className="font-normal text-slate-500">(500+ Families Assisted)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Lead Generation Quiz */}
              <div id="lead-quiz-container" className="lg:col-span-6">
                <TargetedLeadQuiz funnelType="first-home" />
              </div>
            </div>
          </div>
        </section>

        {/* 40+ LENDER LOGOS MARQUEE */}
        <LenderPanelSection />

        {/* 3 STEPS TO HOME OWNERSHIP */}
        <section className="py-16 md:py-24 bg-white border-y border-slate-100">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
            <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
              Simple 3-Step Process
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              How We Get You Into Your First Home
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-12">
              From calculating your real borrowing power to collecting your house keys, our end-to-end guidance makes your first home purchase seamless.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  1
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Complete 60-Second Quiz
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Answer 6 quick questions so we understand your target price, savings, and employment. No credit checks or endless paperwork.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  2
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  We Compare 40+ Lenders
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Your dedicated mortgage broker scans top banks, applies government 5% schemes, and shortlists the lowest interest rate options tailored for you.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  3
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Fast Pre-Approval in Hand
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Go to open inspections and auctions with complete confidence knowing your formal bank pre-approval is secured and ready.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KEY FIRST HOME BUYER BENEFITS */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                Government Grants & Exemptions
              </span>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Grants & Savings We Unlock For You
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Navigating federal and state schemes can be confusing. We handle the paperwork so you get every dollar you qualify for.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#10A3EB] flex items-center justify-center">
                  <Gift className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">First Home Guarantee (FHBG)</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Buy with only 5% deposit. The Australian government acts as guarantor so you avoid $15,000–$30,000 in LMI costs.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Percent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Stamp Duty Exemptions</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Save up to $30,000 in state stamp duties depending on your state threshold (NSW, VIC, QLD, WA, SA).
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">First Home Owner Grant (FHOG)</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Receive a direct cash grant of $10,000 to $15,000 when buying or building a brand-new home.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">First Home Super Saver Scheme</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Withdraw voluntary super contributions (up to $50,000) taxed at concessional rates to boost your deposit.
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
          subtitleText="Real stories from Australian first home buyers who bought faster with Mortgage Xperts."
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
                Everything You Need to Know
              </h2>
            </div>

            <div className="space-y-3">
              {FHB_FAQS.map((faq, i) => {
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
              Ready to Stop Renting?
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-white"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Check Your Real First Home Borrowing Power Today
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
                Start Your 60-Second Quiz <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer: Leak-free without extraneous contact distractions */}
      <SiteFooter settings={settings} noNavigation={true} hideContactInfo={true} />
    </div>
  );
}
