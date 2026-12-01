import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, Tag } from 'lucide-react';

export function formatMrp(mrp) {
  if (mrp === null || mrp === undefined || mrp === '') {
    return null;
  }
  const num = Number(mrp);
  if (Number.isNaN(num)) return null;
  const formatted = Number.isInteger(num)
    ? num.toLocaleString('en-IN')
    : num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `Rs.${formatted}`;
}

export default function ProductCard({ product, compact = false, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const priceLabel = formatMrp(product.mrp);
  const showImage = Boolean(product.image) && !imgFailed;

  const inquiryParams = new URLSearchParams();
  inquiryParams.set('product', `${product.name} (${product.code})`);
  if (product.brand && product.brand !== 'Partner Range') {
    inquiryParams.set('brand', product.brand);
  }
  const inquiryHref = `/contact?${inquiryParams.toString()}`;

  return (
    <article
      className={`group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md hover:border-teal-300/80 transition-all duration-200 ${className}`}
    >
      {/* Product Image Stage */}
      <Link
        to={inquiryHref}
        className={`relative bg-white sm:bg-slate-50/70 border-b border-slate-100 flex items-center justify-center overflow-hidden aspect-square sm:aspect-auto p-2.5 ${
          compact ? 'sm:h-44 sm:p-4' : 'sm:h-52 sm:p-5'
        }`}
      >
        {/* SKU & Brand Badges (hidden on compact mobile to keep photos clean) */}
        <span className="hidden sm:inline-flex absolute top-3 left-3 z-10 items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-white/90 text-slate-600 border border-slate-200/80 shadow-2xs">
          {product.code}
        </span>

        <span className="hidden sm:inline-flex absolute top-3 right-3 z-10 items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50/95 text-teal-800 border border-teal-200/70">
          {product.brand !== 'Partner Range' ? product.brand : 'Catalog'}
        </span>

        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 mix-blend-multiply"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-2 py-2 sm:px-4 sm:py-3">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-slate-50 sm:bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-teal-700 mb-1.5 sm:mb-2">
              <Package className="w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-400 line-clamp-1">
              {product.category}
            </span>
          </div>
        )}
      </Link>

      {/* Product Details */}
      <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between gap-2 sm:gap-4">
        <div>
          <p className="hidden sm:block text-[11px] font-semibold uppercase tracking-wider text-sky-700">
            {product.category}
          </p>
          <Link to={inquiryHref} className="block">
            <h3 className="sm:mt-1 font-sans sm:font-display font-medium sm:font-bold text-xs sm:text-base text-slate-800 sm:text-slate-900 leading-snug group-hover:text-teal-700 transition-colors line-clamp-2 min-h-[2.25rem] sm:min-h-0">
              {product.name}
            </h3>
          </Link>
          <div className="hidden sm:inline-flex mt-2 items-center gap-1.5 text-xs text-slate-500">
            <Tag className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span>Unit: {product.uom || 'PCS'}</span>
          </div>
        </div>

        {/* Mobile Compact Price + Muted SKU/Unit Row */}
        <div className="sm:hidden pt-0.5 space-y-1">
          {priceLabel ? (
            <div className="font-display text-sm font-bold text-teal-700 leading-tight">
              {priceLabel}
            </div>
          ) : (
            <div className="text-[11px] font-semibold text-teal-700">Price on Inquiry</div>
          )}
          <div className="flex items-center justify-between gap-1 text-[10px] text-slate-400">
            <span className="truncate font-mono">
              {product.code} &middot; {product.uom || 'PCS'}
            </span>
            <Link
              to={inquiryHref}
              className="font-semibold text-teal-700 hover:text-teal-800 shrink-0"
            >
              Inquire
            </Link>
          </div>
        </div>

        {/* Desktop Price & Inquiry CTA */}
        <div className="hidden sm:block pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">MRP</span>
            {priceLabel ? (
              <span className="font-display text-lg font-extrabold text-slate-900">
                {priceLabel}
              </span>
            ) : (
              <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200/70">
                Price on Inquiry
              </span>
            )}
          </div>

          <Link
            to={inquiryHref}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-teal-600 text-slate-800 hover:text-white border border-slate-200 hover:border-teal-600 text-sm font-semibold transition-colors"
          >
            <span>Inquire Product</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
