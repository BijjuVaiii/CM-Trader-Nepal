import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none" aria-hidden="true">
                  <path
                    d="M20 7v26M7 20h26"
                    stroke="#14B8A6"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <circle cx="20" cy="20" r="6.5" fill="#FFFFFF" />
                  <circle cx="20" cy="20" r="3" fill="#0284C7" />
                </svg>
              </div>
              <div>
                <span className="block font-display text-lg font-bold text-white">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-xs text-teal-400 font-medium">
                  Wholesale &amp; Retail Dermatology Distribution
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Trusted partner for dermatology clinics, hospitals, pharmacies, and retail skincare
              buyers across Biratnagar, Koshi Province, and Nepal.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-teal-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-teal-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-teal-400 transition-colors">
                  Partner Brands
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-teal-400 transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-teal-400 transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.shortAddress}</span>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-teal-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneCompact}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-teal-400 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Business Verification Box */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Business Verification
            </h2>
            <div className="rounded-xl bg-slate-800/70 border border-slate-700/80 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold uppercase tracking-wide">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Verified Trade Profile</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {COMPANY_INFO.registrationStatus} operating from {COMPANY_INFO.city},{' '}
                {COMPANY_INFO.province}.
              </p>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors pt-1"
              >
                <span>WhatsApp Desk ({COMPANY_INFO.whatsappDigits})</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Informational Product &amp; Distribution Catalog — Wholesale &amp; Retail Inquiries Only.</p>
        </div>
      </div>
    </footer>
  );
}
