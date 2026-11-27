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
  TrendingUp,
  LineChart,
  Coins,
  Building,
  ArrowRight,
  Layers,
  Calculator
} from "lucide-react";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SiteFooter } from "@/app/components/SiteFooter";
import { LenderPanelSection } from "@/app/components/LenderPanelSection";
import { TestimonialSection } from "@/app/components/TestimonialSection";
import { TargetedLeadQuiz } from "@/app/components/TargetedLeadQuiz";

const INVESTOR_FAQS = [
  {
    q: "How does releasing equity from my existing home work to buy an investment property?",
    a: "Equity is the difference between the current market value of your property and the amount you owe on your mortgage. Most lenders allow you to borrow up to 80% of your property's value without paying LMI. That released equity can be set up as a separate loan facility or line of credit to cover the full deposit, stamp duty, and legal fees of your next investment property — meaning you don't need to dip into cash savings.",
  },
  {
    q: "What is cross-collateralization and why should I avoid it?",
    a: "Cross-collateralization occurs when a bank uses multiple properties as security for a single loan. If one property underperforms or you want to sell one, the bank controls the proceeds. At Mortgage Xperts, we structure loans independently ('standalone security') across different lenders to protect your personal home and ensure maximum borrowing flexibility.",
  },
  {
    q: "How do lenders calculate rental income towards my borrowing power?",
    a: "Different banks shade rental income differently. Most major banks recognize between 70% and 90% of projected gross rental income. Some specialist lenders also allow higher rental yields, negative gearing tax benefits, and future capital depreciation. We match you with lenders who offer the highest servicing capacity for your profile.",
  },
  {
    q: "Should I choose Interest-Only or Principal & Interest for my investment property?",
    a: "Many Australian property investors prefer Interest-Only repayments (typically for 1 to 5 years) to minimize monthly holding costs, maximize tax-deductible interest payments, and funnel excess cashflow into non-deductible debt (like their owner-occupied home loan). We help you model both options with your accountant.",
  },
  {
    q: "Is there any cost for your investment mortgage broker service?",
    a: "None. Our standard residential mortgage broking services are 100% free to you as the borrower. We are paid by the chosen lender when your loan settles. You get unbiased advice, rate negotiations, and complete portfolio structuring at zero out-of-pocket cost.",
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
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/25 to-[#F8FAFC] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-100">
          {/* Subtle Background Glows */}
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-sky-200/20 rounded-full blur-[140px] pointer-events-none -z-10" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-indigo-100/25 rounded-full blur-[130px] pointer-events-none -z-10" />

          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Pitch & Trust Proof */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 shadow-xs">
                  <TrendingUp className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-[#2563EB] text-xs font-black uppercase tracking-wider">
                    Property Investment Lending
                  </span>
                </div>

                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-[1.15] tracking-tight"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  Fund 100% of Your Next Investment Property With{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10A3EB] to-[#2563EB]">
                    Usable Home Equity.
                  </span>
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                  Tap into the wealth sitting inside your home. Structure your investment loans for maximum tax deductions, protect your family assets, and build a scalable property portfolio across 40+ Australian lenders.
                </p>

                {/* Key Pillars */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>$0 Cash Out of Pocket:</strong> Release equity from your home to fund deposit, stamp duty, and settlement fees.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Tax-Smart Loan Structuring:</strong> Separate offset accounts and interest-only options to optimize negative gearing.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>Standalone Security:</strong> Never cross-collateralize your family home with speculative investment assets.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      <strong>High-Servicing Lenders:</strong> Access banks that count up to 90% of rental income to boost borrowing capacity.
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
                      4.9/5 <span className="font-normal text-slate-500">(500+ Australian Families)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Lead Generation Quiz */}
              <div id="lead-quiz-container" className="lg:col-span-6">
                <TargetedLeadQuiz funnelType="investment" />
              </div>
            </div>
          </div>
        </section>

        {/* 40+ LENDER LOGOS MARQUEE */}
        <LenderPanelSection />

        {/* 3 STEPS TO BUILDING YOUR PROPERTY PORTFOLIO */}
        <section className="py-16 md:py-24 bg-white border-y border-slate-100">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 text-center">
            <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
              The Strategic Investor Path
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              How We Structure Your Property Investment Loan
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-12">
              Investing in property requires proper financial architecture. We ensure your loans give you maximum leverage without choking your household budget.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  1
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Free Equity Valuation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We run automated bank desktop valuations on your existing property to calculate exactly how much usable equity you can unlock tax-free.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  2
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Tailored Loan Architecture
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We structure your loan with standalone securities, interest-only options, and offset accounts to maximize personal tax deductions.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative group hover:border-[#10A3EB] transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#10A3EB] to-[#2563EB] text-white flex items-center justify-center text-lg font-black mb-6 shadow-md shadow-blue-500/20">
                  3
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1F3A] mb-2">
                  Acquire With Pre-Approval
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Bid at auction or negotiate private treaty contracts with ironclad finance pre-approval, knowing your interest rates and loan limits are locked in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY INVESTORS CHOOSE MORTGAGE XPERTS */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[#2563EB] text-xs font-black uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                Strategic Advantages
              </span>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0B1F3A] mt-3 mb-4"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                Why Smart Investors Work With Us
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Going directly to your everyday branch can limit your borrowing capacity. We give you full access to tier-one investor policies across the market.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#10A3EB] flex items-center justify-center">
                  <Coins className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">100% Equity Release</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Borrow up to 80% LVR against your current home so your cash savings remain untouched for emergencies or future investments.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">De-Linked Security</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Keep each property ring-fenced so one asset&apos;s valuation doesn&apos;t jeopardize your entire portfolio or primary home.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">Cashflow & Yield Modeling</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We calculate net rental yields, interest repayments, and council/strata holding costs so you know your true monthly cashflow.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">SMSF & Trust Lending</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Looking to buy property inside your Self-Managed Super Fund? We handle specialized LRBA and unit trust financing.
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
          subtitleText="Hear from Australian homeowners who built wealth and expanded their property portfolios with Mortgage Xperts."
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
                Property Investment Lending Answers
              </h2>
            </div>

            <div className="space-y-3">
              {INVESTOR_FAQS.map((faq, i) => {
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
              Unlock Your Usable Equity
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-white"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              Discover Your Investment Borrowing Power in 60 Seconds
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              Free equity calculation across 40+ lenders. No credit check required. Start your quiz now.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToQuiz}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#10A3EB] to-[#2563EB] text-white font-bold text-sm shadow-xl hover:opacity-95 transition cursor-pointer"
              >
                Start Investment Quiz <ArrowRight className="w-4 h-4" />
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
