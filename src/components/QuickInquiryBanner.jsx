import { Link } from 'react-router-dom';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export default function QuickInquiryBanner() {
  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 sm:px-12 sm:py-14 shadow-lg">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 85% 20%, #0D9488 0%, transparent 45%), radial-gradient(circle at 15% 85%, #0284C7 0%, transparent 40%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/15 text-teal-300 border border-teal-500/30">
                Wholesale &amp; Retail Inquiry Desk
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                Partner with C.M Traders Nepal for Reliable Dermatology Supply
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you represent a dermatology clinic, hospital pharmacy, retail chemist, or
                are seeking genuine skincare products in Biratnagar and Koshi Province, our team is
                ready to assist.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-400" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>Email Us</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
