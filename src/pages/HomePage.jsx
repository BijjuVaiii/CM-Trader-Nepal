import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  MapPin,
  Headset,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Phone,
} from 'lucide-react';
import { PARTNER_BRANDS } from '../data/brands';
import { PRODUCTS, FEATURED_PRODUCT_CODES } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import ProductCard from '../components/ProductCard';
import QuickInquiryBanner from '../components/QuickInquiryBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const CATEGORY_TILES = [
  {
    category: 'Sunscreens & Photoprotection',
    shortLabel: 'Sunscreens',
    image: '/images/products/ce00010.webp',
  },
  {
    category: 'Cleansers & Face Washes',
    shortLabel: 'Face Wash',
    image: '/images/products/ac00006.webp',
  },
  {
    category: 'Moisturizers, Creams & Topicals',
    shortLabel: 'Creams & Lotions',
    image: '/images/products/ad00006.webp',
  },
  {
    category: 'Serums & Targeted Actives',
    shortLabel: 'Serums',
    image: '/images/products/an00001.webp',
  },
  {
    category: 'Hair & Scalp Care',
    shortLabel: 'Hair Care',
    image: '/images/products/bi00001.webp',
  },
  {
    category: 'Soaps, Bars & Bath Care',
    shortLabel: 'Soaps & Bars',
    image: '/images/products/ac00012.webp',
  },
  {
    category: 'Oral & Dental Care',
    shortLabel: 'Oral Care',
    image: '/images/products/de00018.webp',
  },
  {
    category: 'Supplements & Wellness',
    shortLabel: 'Wellness',
    image: '/images/products/co00012.webp',
  },
];

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Authentic Dermatology Sourcing',
    description:
      'Direct, verifiable sourcing across trusted dermatological and skincare brands with strict focus on product integrity and proper handling.',
    accent: 'bg-teal-50 text-teal-700 border-teal-200/70',
  },
  {
    icon: Building2,
    title: 'Wholesale & Retail Distribution',
    description:
      'Dedicated supply channels serving dermatology clinics, hospital pharmacies, and cosmetic retailers alongside direct retail inquiries.',
    accent: 'bg-sky-50 text-sky-700 border-sky-200/70',
  },
  {
    icon: MapPin,
    title: 'Established in Biratnagar',
    description:
      'Strategically located at Hospital Chowk, Biratnagar for responsive fulfillment across Koshi Province and wider Nepal.',
    accent: 'bg-slate-100 text-slate-800 border-slate-200',
  },
  {
    icon: Headset,
    title: 'Dedicated Partner Support',
    description:
      'Responsive ordering assistance, brand availability updates, and personalized guidance for both clinic buyers and retail customers.',
    accent: 'bg-teal-50 text-teal-700 border-teal-200/70',
  },
];

export default function HomePage() {
  usePageMeta(
    'C.M Traders Nepal | Trusted Dermatology & Skincare Distribution — Biratnagar',
    'Premier wholesale and retail dermatology and skincare distributor in Hospital Chowk, Biratnagar, serving clinics, pharmacies, and retail buyers across Koshi Province and Nepal.'
  );

  const featuredBrands = PARTNER_BRANDS.filter((brand) => brand.featured);
  const featuredProducts = FEATURED_PRODUCT_CODES.map((code) =>
    PRODUCTS.find((p) => p.code === code)
  ).filter(Boolean);

  return (
    <>
      {/* Top Section: Product Highlight */}
      <section className="relative overflow-hidden bg-slate-50 bg-clinical-grid border-b border-slate-200/80 py-5 sm:py-16">
        <div
          className="hidden sm:block absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white/90 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
          {/* Desktop Editorial Header */}
          <div className="hidden sm:flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-teal-700">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                <span>Product Price List Highlights &bull; {PRODUCTS.length} SKUs Available</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Featured Dermatology &amp; Skincare Products
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Explore authentic clinical dermatology and daily skincare formulations distributed by{' '}
                <strong className="text-slate-900">C.M Traders Nepal</strong> across Biratnagar,
                Koshi Province, and Nepal—with transparent reference MRP for wholesale and retail
                inquiries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Browse Full Catalog ({PRODUCTS.length})</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-sm font-semibold shadow-2xs transition-colors"
              >
                <span>Send an Inquiry</span>
              </Link>
            </div>
          </div>

          {/* Mobile Compact White Showcase Container + Desktop 4-Column Grid */}
          <div className="rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-200 sm:border-0 p-3 sm:p-0 shadow-2xs sm:shadow-none">
            {/* Mobile Section Header Bar */}
            <div className="flex sm:hidden items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-100">
              <div>
                <h1 className="font-display text-sm font-bold text-teal-700">
                  Featured Products
                </h1>
                <p className="text-[11px] text-slate-500">
                  {PRODUCTS.length} SKUs &bull; Wholesale &amp; Retail
                </p>
              </div>
              <Link
                to="/products"
                className="px-3 py-1.5 rounded-md border border-teal-600 text-teal-700 hover:bg-teal-50 text-xs font-semibold shrink-0"
              >
                Browse All Products
              </Link>
            </div>

            {/* Mobile Horizontal Product Shelf / Desktop 4-Col Grid */}
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x sm:snap-none pb-1 sm:pb-0">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.code}
                  product={product}
                  compact
                  className="w-[44%] min-w-[144px] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:shrink"
                />
              ))}
            </div>
          </div>

          {/* Category Thumbnail Strip (matching compact catalog categories) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="font-display text-sm sm:text-base font-bold text-slate-800">
                Categories
              </h2>
              <Link
                to="/products"
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
              >
                <span>All {PRODUCTS.length} Items</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
              <div className="grid grid-cols-4 lg:grid-cols-8 divide-x divide-y divide-slate-100">
                {CATEGORY_TILES.map((tile) => (
                  <Link
                    key={tile.category}
                    to={`/products?category=${encodeURIComponent(tile.category)}`}
                    className="group flex flex-col items-center justify-start p-2.5 sm:p-3.5 hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-slate-50/70 border border-slate-100 flex items-center justify-center p-1.5 mb-2 overflow-hidden">
                      <img
                        src={tile.image}
                        alt={tile.shortLabel}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <span className="text-[11px] sm:text-xs font-medium text-slate-700 group-hover:text-teal-700 text-center leading-tight line-clamp-2">
                      {tile.shortLabel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distribution Overview & Hub Details */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Biratnagar &bull; Koshi Province &bull; Nepal
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-[1.15]">
                Trusted Dermatology &amp; Skincare Distribution in{' '}
                <span className="text-teal-700">Biratnagar &amp; Across Nepal</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                C.M Traders Nepal delivers authentic dermatological formulations and daily skincare
                solutions with dependable wholesale supply for pharmacies, hospitals, and clinics—plus
                direct retail availability for individual buyers across Koshi Province and Nepal.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm sm:text-base shadow-sm transition-colors"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/brands"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-sm sm:text-base shadow-2xs transition-colors"
                >
                  <span>Explore Brands</span>
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" aria-hidden="true" />
                  15 Partner Brands &bull; {PRODUCTS.length} Products
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" aria-hidden="true" />
                  Wholesale &amp; Retail Supply
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" aria-hidden="true" />
                  Hospital Chowk, Biratnagar
                </span>
              </div>
            </div>

            {/* Clinical Trust & Distribution Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      Distribution Hub
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                      C.M Traders Nepal
                    </h3>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200/70">
                    B2B &amp; B2C
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-sm">
                  <div className="rounded-2xl bg-white border border-slate-200/80 p-4">
                    <dt className="text-xs font-medium text-slate-500">Primary Hub Location</dt>
                    <dd className="font-semibold text-slate-900 mt-1">
                      {COMPANY_INFO.fullAddress}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-white border border-slate-200/80 p-4">
                    <dt className="text-xs font-medium text-slate-500">Who We Supply</dt>
                    <dd className="font-semibold text-slate-900 mt-1">
                      Dermatology Clinics, Pharmacies, Hospitals &amp; Retail Buyers
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-sky-50/80 border border-sky-200/70 p-4 flex items-center justify-between gap-3">
                    <div>
                      <dt className="text-xs font-medium text-sky-800">Direct Inquiry Line</dt>
                      <dd className="font-display font-bold text-slate-900 text-base mt-0.5">
                        {COMPANY_INFO.phoneDisplay}
                      </dd>
                    </div>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors shrink-0"
                      aria-label="Call C.M Traders Nepal"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </dl>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Informational product catalog — reach out directly for wholesale price lists,
                  stock availability, or retail guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Value Pillars */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Why Partner With Us
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Clinical Integrity Meets Dependable Regional Supply
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Built for healthcare providers and discerning skincare buyers who prioritize product
              authenticity, transparent service, and reliable availability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-md hover:border-teal-200 transition-all duration-200"
                >
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 ${pillar.accent}`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Brands Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                Partner Portfolio
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Featured Dermatology &amp; Skincare Brands
              </h2>
              <p className="mt-2.5 text-slate-600 text-sm sm:text-base">
                A curated selection from our 15 partner brands available for wholesale supply and
                retail inquiry.
              </p>
            </div>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>View Full Brand Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredBrands.map((brand) => (
              <Link
                key={brand.id}
                to={`/contact?brand=${encodeURIComponent(brand.name)}`}
                className="group rounded-2xl bg-slate-50/70 border border-slate-200 p-5 flex flex-col justify-between hover:bg-white hover:border-teal-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="h-11 min-w-11 px-2.5 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-display font-bold text-sm text-teal-700 group-hover:bg-teal-50 group-hover:border-teal-200 transition-colors">
                    {brand.monogram}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-slate-300 group-hover:text-teal-600 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-teal-700 transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{brand.category}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              <span>Explore all 15 partner brands</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Quick Inquiry Banner */}
      <QuickInquiryBanner />
    </>
  );
}
