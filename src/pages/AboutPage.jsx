import { Link } from 'react-router-dom';
import {
  Building2,
  UserCheck,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import QuickInquiryBanner from '../components/QuickInquiryBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const WHOLESALE_POINTS = [
  'Consistent wholesale fulfillment for hospitals, dermatology clinics, and retail pharmacies',
  'Access to 15 clinical dermatology, daily skincare, and specialty formulation brands',
  'Streamlined regional dispatch from Hospital Chowk, Biratnagar across Koshi Province & Nepal',
  'Dedicated account communication for stock planning and partner brand inquiries',
];

const RETAIL_POINTS = [
  'Authentic, directly sourced dermatological and daily skincare products',
  'Guidance on brand availability for clinic-recommended skincare routines',
  'Convenient inquiry support via phone, email, or WhatsApp before visiting or ordering',
  'Transparent service backed by an established Biratnagar distribution firm',
];

export default function AboutPage() {
  usePageMeta(
    'About Us | C.M Traders Nepal — Biratnagar Dermatology Distributor',
    'Learn about C.M Traders Nepal, our wholesale and retail dermatology distribution mission in Biratnagar, Koshi Province, and our business verification details.'
  );

  return (
    <>
      {/* Page Header */}
      <section className="bg-slate-50 bg-clinical-grid border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80">
              About C.M Traders Nepal
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Dedicated to Authentic Dermatology &amp; Skincare Distribution
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Based in Hospital Chowk, Biratnagar, C.M Traders Nepal connects trusted dermatological
              and skincare brands with healthcare providers, pharmacies, and retail buyers across
              Koshi Province and Nepal.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Company Overview &amp; Mission
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Bridging Clinical Dermatology Standards with Regional Accessibility
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  C.M Traders Nepal operates as a specialized wholesale and retail distributor of
                  dermatological and skincare formulations headquartered in Biratnagar, Nepal. Our
                  mission is straightforward: ensure clinics, pharmacies, cosmetic retailers, and
                  end consumers have dependable access to genuine, practitioner-trusted skin care
                  brands.
                </p>
                <p>
                  Positioned near Hospital Chowk—the medical hub of Biratnagar—we work closely with
                  clinical practices and regional pharmacy networks across Koshi Province and beyond
                  to maintain consistent brand availability, responsive communication, and reliable
                  supply coordination.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/brands"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
                >
                  <span>Browse 15 Partner Brands</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>

            {/* Business Compliance & Verification Box */}
            <div className="lg:col-span-5">
              <div
                aria-labelledby="compliance-heading"
                className="rounded-3xl bg-slate-50 border-2 border-teal-600/25 p-6 sm:p-8 shadow-sm space-y-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      Official Trade Verification
                    </p>
                    <h2
                      id="compliance-heading"
                      className="font-display text-xl font-bold text-slate-900 mt-0.5"
                    >
                      Business Compliance &amp; Verification
                    </h2>
                  </div>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="rounded-xl bg-white border border-slate-200 p-4">
                    <dt className="text-xs font-medium text-slate-500">Registered Entity Name</dt>
                    <dd className="font-semibold text-slate-900 mt-1">{COMPANY_INFO.name}</dd>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 p-4">
                    <dt className="text-xs font-medium text-slate-500">Registration Status</dt>
                    <dd className="font-semibold text-slate-900 mt-1 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                      <span>{COMPANY_INFO.registrationStatus}</span>
                    </dd>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 p-4">
                    <dt className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                      <span>Operating Location</span>
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-1">
                      {COMPANY_INFO.fullAddress}
                    </dd>
                  </div>

                  <div className="rounded-xl bg-sky-50/80 border border-sky-200 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-sky-800 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                      <span>PAN Details</span>
                    </dt>
                    <dd className="font-mono font-semibold text-slate-900 mt-1.5">
                      PAN No: {COMPANY_INFO.panPlaceholder}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-4 text-xs text-slate-600">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-teal-700 font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 hover:text-teal-700 font-medium"
                  >
                    <Mail className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
              Distribution Channels
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Who We Serve
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Structured to support both institutional B2B procurement and direct B2C skincare
              inquiries with equal care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Wholesale Partners */}
            <article className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200/70 text-teal-700 flex items-center justify-center mb-5">
                  <Building2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  B2B Supply
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  Wholesale Partners
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Supporting hospitals, dermatology clinics, community pharmacies, and cosmetic
                  retailers with authentic inventory and dependable regional fulfillment.
                </p>

                <ul className="mt-6 space-y-3">
                  {WHOLESALE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  to="/contact?type=Wholesale%20%2F%20Bulk%20Order"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  <span>Request Wholesale Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Retail Customers */}
            <article className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200/70 text-sky-700 flex items-center justify-center mb-5">
                  <UserCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                  B2C Availability
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  Retail Customers
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Helping individual buyers in Biratnagar and nearby areas verify availability and
                  source genuine dermatologist-recommended skincare products.
                </p>

                <ul className="mt-6 space-y-3">
                  {RETAIL_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-sky-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  to="/contact?type=Retail%20Inquiry"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800"
                >
                  <span>Send a Retail Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <QuickInquiryBanner />
    </>
  );
}
