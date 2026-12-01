import { Link } from 'react-router-dom';
import { ArrowRight, Package } from 'lucide-react';

const BRANDS_WITH_PRODUCTS = new Set([
  'Galderma',
  'Fixderma',
  'Brinton',
  'Curatio',
  'H&H',
  'Glowrious',
  'Contiderma',
  'Anndossa',
  'Biorom',
  'Alphaderm',
  'Derma',
]);

const ACCENT_STYLES = {
  teal: 'bg-teal-50 text-teal-700 border-teal-200/80',
  sky: 'bg-sky-50 text-sky-700 border-sky-200/80',
  slate: 'bg-slate-100 text-slate-800 border-slate-200',
};

export default function BrandCard({ brand }) {
  const badgeClasses = ACCENT_STYLES[brand.accent] || ACCENT_STYLES.teal;
  const hasProducts = BRANDS_WITH_PRODUCTS.has(brand.name);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-teal-300/80 transition-all duration-200">
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          {/* Placeholder Brand Logo Badge */}
          <div
            className={`h-14 min-w-14 px-3 rounded-xl border flex items-center justify-center font-display font-bold tracking-tight text-base ${badgeClasses}`}
            aria-hidden="true"
          >
            {brand.monogram}
          </div>

          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/70">
            {brand.category}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
          {brand.name}
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-sky-700">
          {brand.focusTag}
        </p>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          {brand.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
        {hasProducts && (
          <Link
            to={`/products?brand=${encodeURIComponent(brand.name)}`}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200/80 text-xs sm:text-sm font-semibold transition-colors"
          >
            <Package className="w-4 h-4" aria-hidden="true" />
            <span>View {brand.name} Products</span>
          </Link>
        )}
        <Link
          to={`/contact?brand=${encodeURIComponent(brand.name)}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-teal-600 text-slate-800 hover:text-white border border-slate-200 hover:border-teal-600 text-sm font-semibold transition-colors"
        >
          <span>Inquire About Brand</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
