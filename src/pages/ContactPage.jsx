import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Send,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PARTNER_BRANDS } from '../data/brands';
import { usePageMeta } from '../hooks/usePageMeta';

const INQUIRY_TYPES = [
  'Wholesale / Bulk Order',
  'Retail Inquiry',
  'Brand Partnership',
  'General Question',
];

export default function ContactPage() {
  usePageMeta(
    'Contact & Inquiry | C.M Traders Nepal — Biratnagar',
    'Contact C.M Traders Nepal in Hospital Chowk, Biratnagar for wholesale or retail dermatology and skincare inquiries via phone, email, WhatsApp, or our online inquiry form.'
  );

  const [searchParams] = useSearchParams();
  const initialBrand = searchParams.get('brand');
  const initialType = searchParams.get('type');
  const initialProduct = searchParams.get('product');

  const [formData, setFormData] = useState({
    fullName: '',
    inquiryType: INQUIRY_TYPES.includes(initialType) ? initialType : INQUIRY_TYPES[0],
    phone: '',
    email: '',
    selectedBrands:
      initialBrand && PARTNER_BRANDS.some((b) => b.name === initialBrand) ? [initialBrand] : [],
    otherBrands: initialProduct || '',
    message: initialProduct
      ? `Please share availability and wholesale/retail details for ${initialProduct}.`
      : '',
  });

  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (initialBrand && PARTNER_BRANDS.some((b) => b.name === initialBrand)) {
      setFormData((prev) =>
        prev.selectedBrands.includes(initialBrand)
          ? prev
          : { ...prev, selectedBrands: [...prev.selectedBrands, initialBrand] }
      );
    }
    if (initialType && INQUIRY_TYPES.includes(initialType)) {
      setFormData((prev) => ({ ...prev, inquiryType: initialType }));
    }
    if (initialProduct) {
      setFormData((prev) => ({
        ...prev,
        otherBrands: initialProduct,
        message: prev.message || `Please share availability and wholesale/retail details for ${initialProduct}.`,
      }));
    }
  }, [initialBrand, initialType, initialProduct]);

  const toggleBrand = (brandName) => {
    setFormData((prev) => {
      const exists = prev.selectedBrands.includes(brandName);
      return {
        ...prev,
        selectedBrands: exists
          ? prev.selectedBrands.filter((b) => b !== brandName)
          : [...prev.selectedBrands, brandName],
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name or business/clinic name.';
    }
    const phoneDigits = formData.phone.replace(/[^\d+]/g, '');
    if (!phoneDigits || phoneDigits.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please provide a valid phone number.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const allBrands = [
      ...formData.selectedBrands,
      ...(formData.otherBrands.trim() ? [formData.otherBrands.trim()] : []),
    ];

    setSubmittedRecord({
      referenceId: `CMT-${String(Date.now()).slice(-6)}`,
      fullName: formData.fullName.trim(),
      inquiryType: formData.inquiryType,
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      brands: allBrands,
      message: formData.message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setFormData({
      fullName: '',
      inquiryType: INQUIRY_TYPES[0],
      phone: '',
      email: '',
      selectedBrands: [],
      otherBrands: '',
      message: '',
    });
  };

  const buildWhatsAppSummaryUrl = (record) => {
    const brandText = record.brands.length > 0 ? record.brands.join(', ') : 'General Catalog';
    const text = [
      `Hello C.M Traders Nepal (${record.referenceId})`,
      `Name/Business: ${record.fullName}`,
      `Inquiry Type: ${record.inquiryType}`,
      `Phone: ${record.phone}`,
      `Email: ${record.email}`,
      `Brand(s): ${brandText}`,
      `Message: ${record.message}`,
    ].join('\n');
    return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      {/* Header */}
      <section className="bg-slate-50 bg-clinical-grid border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/80">
              Contact &amp; Inquiry Desk
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Connect with C.M Traders Nepal
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Submit a wholesale bulk request, pharmacy restock inquiry, or retail product question.
              Our Biratnagar team responds promptly during business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Details */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Direct Channels
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                    Contact Details
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Phone */}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-300 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-medium text-slate-500">
                        Phone Number
                      </span>
                      <span className="block font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                        {COMPANY_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-300 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-medium text-slate-500">
                        Email Address
                      </span>
                      <span className="block font-semibold text-slate-900 group-hover:text-teal-700 transition-colors break-all">
                        {COMPANY_INFO.email}
                      </span>
                    </div>
                  </a>

                  {/* Address */}
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-medium text-slate-500">
                        Physical Location
                      </span>
                      <span className="block font-semibold text-slate-900">
                        {COMPANY_INFO.fullAddress}
                      </span>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="w-full">
                      <span className="block text-xs font-medium text-slate-500 mb-1.5">
                        Business Hours
                      </span>
                      <ul className="space-y-1 text-sm">
                        {COMPANY_INFO.businessHours.map((slot) => (
                          <li key={slot.days} className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                            <span className="font-semibold text-slate-900">{slot.days}</span>
                            <span className="text-slate-600">{slot.hours}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>WhatsApp Inquiry ({COMPANY_INFO.whatsappDigits})</span>
                </a>
              </div>
            </aside>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              {submittedRecord ? (
                <div
                  role="status"
                  className="rounded-3xl bg-white border-2 border-teal-500/40 p-6 sm:p-10 shadow-sm space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700">
                        Inquiry Recorded &bull; {submittedRecord.referenceId}
                      </span>
                      <h2 className="font-display text-2xl font-bold text-slate-900 mt-1.5">
                        Thank You, {submittedRecord.fullName}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        Your inquiry details have been validated and prepared. Our distribution
                        desk in Biratnagar will review your request, or you can send this summary
                        immediately via WhatsApp for priority handling.
                      </p>
                    </div>
                  </div>

                  <dl className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <dt className="text-xs text-slate-500">Inquiry Type</dt>
                        <dd className="font-semibold text-slate-900">
                          {submittedRecord.inquiryType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Phone / Email</dt>
                        <dd className="font-semibold text-slate-900">
                          {submittedRecord.phone} &bull; {submittedRecord.email}
                        </dd>
                      </div>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Brand(s) of Interest</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {submittedRecord.brands.length > 0
                          ? submittedRecord.brands.join(', ')
                          : 'General Catalog Inquiry'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Message</dt>
                      <dd className="text-slate-700 mt-0.5 whitespace-pre-line">
                        {submittedRecord.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppSummaryUrl(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Summary on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-9 shadow-sm space-y-6"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                      Inquiry Form
                    </p>
                    <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                      Send a Wholesale or Retail Inquiry
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Fields marked with <span className="text-rose-600 font-semibold">*</span> are
                      required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name / Business Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Full Name / Business Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g., Koshi Skin Clinic or Aarav Sharma"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.fullName ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Inquiry Type */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inquiryType"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        {INQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g., +977 980-XXXXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.phone ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@clinicorcompany.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.email ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Brand(s) of Interest Multi-Select */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="block text-sm font-semibold text-slate-800">
                        Brand(s) of Interest
                      </span>
                      <span className="text-xs text-slate-500">
                        {formData.selectedBrands.length} selected
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      {PARTNER_BRANDS.map((brand) => {
                        const selected = formData.selectedBrands.includes(brand.name);
                        return (
                          <button
                            key={brand.id}
                            type="button"
                            onClick={() => toggleBrand(brand.name)}
                            aria-pressed={selected}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                              selected
                                ? 'bg-teal-600 text-white shadow-2xs'
                                : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-300 hover:text-teal-700'
                            }`}
                          >
                            {brand.name}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      aria-label="Additional brands or specific product names"
                      value={formData.otherBrands}
                      onChange={(e) => setFormData({ ...formData, otherBrands: e.target.value })}
                      placeholder="Optional: specify particular product lines or pack quantities..."
                      className="mt-2.5 w-full px-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Message <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your clinic/pharmacy location, product requirements, or retail question..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                        errors.message ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
