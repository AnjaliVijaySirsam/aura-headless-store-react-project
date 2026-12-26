import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShieldCheck, Truck, RotateCcw, Receipt, Star } from 'lucide-react';
import type { PageSection } from '../../types/schema';
import { ProductCatalog } from '../storefront/ProductCatalog';
import { BestsellerCarousel } from '../storefront/BestsellerCarousel';

interface SectionRendererProps {
  section: PageSection;
  enableUrlSync?: boolean;
  isSelected?: boolean;
  isMobilePreview?: boolean;
  onSelect?: (id: string) => void;
}

function getFontFamilyClass(f: string) {
  if (f === 'serif') return 'font-serif';
  if (f === 'mono') return 'font-mono';
  return 'font-sans';
}

function getHeadingSizeClass(s: string) {
  switch (s) {
    case 'sm': return 'text-lg sm:text-xl';
    case 'lg': return 'text-2xl sm:text-3xl';
    case 'xl': return 'text-3xl sm:text-5xl';
    default: return 'text-xl sm:text-2xl';
  }
}

function getTransformClass(t: string) {
  switch (t) {
    case 'uppercase': return 'uppercase';
    case 'lowercase': return 'lowercase';
    case 'capitalize': return 'capitalize';
    default: return 'normal-case';
  }
}

function getMaxWidthClass(w: string) {
  switch (w) {
    case 'sm': return 'max-w-3xl';
    case 'md': return 'max-w-5xl';
    case 'lg': return 'max-w-6xl';
    case 'full': return 'max-w-full';
    default: return 'max-w-7xl';
  }
}

function getRadiusClass(r: string) {
  switch (r) {
    case 'none': return 'rounded-none';
    case 'md': return 'rounded-md';
    case 'lg': return 'rounded-xl';
    case 'full': return 'rounded-2xl';
    default: return 'rounded-[4px]';
  }
}

function ImageCarouselBlock({
  section,
  isMobilePreview,
}: {
  section: Extract<PageSection, { type: 'IMAGE_CAROUSEL' }>;
  isMobilePreview?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const slides = section.props.slides;
  const current = slides[activeIdx % Math.max(1, slides.length)];
  if (!current) return null;

  const fontCls = getFontFamilyClass(section.typography.fontFamily);
  const transformCls = getTransformClass(section.typography.textTransform);
  const mwCls = getMaxWidthClass(section.spacing.maxWidth);
  const radCls = getRadiusClass(section.spacing.borderRadius);

  return (
    <div
      className={`mx-auto px-4 sm:px-6 ${mwCls} ${fontCls}`}
      style={{
        paddingTop: isMobilePreview ? section.mobile.paddingY : section.spacing.paddingTop,
        paddingBottom: isMobilePreview ? section.mobile.paddingY : section.spacing.paddingBottom,
      }}
    >
      {section.props.title && (
        <h2
          className={`mb-4 font-bold ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls}`}
          style={{
            color: section.colors.textColor,
            textAlign: isMobilePreview ? section.mobile.textAlign : section.typography.textAlign,
          }}
        >
          {section.props.title}
        </h2>
      )}
      <div
        className={`relative overflow-hidden border border-slate-300 bg-slate-900 ${radCls}`}
        style={{ height: isMobilePreview ? Math.min(260, section.props.heightPx) : section.props.heightPx }}
      >
        <img src={current.imageUrl} alt={current.title} className="h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent p-6 text-white">
          <h3 className={`text-lg font-bold sm:text-2xl ${transformCls}`}>{current.title}</h3>
          <p className="mt-1 text-xs text-slate-200 sm:text-sm">{current.subtitle}</p>
          {current.ctaText && (
            <div className="mt-3">
              <Link
                to={current.ctaLink || '/collections'}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex rounded-[4px] px-4 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: section.colors.buttonBgColor || '#10b981',
                  color: section.colors.buttonTextColor || '#020617',
                }}
              >
                {current.ctaText}
              </Link>
            </div>
          )}
        </div>
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((p) => (p - 1 + slides.length) % slides.length);
              }}
              aria-label="Previous slide"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-[4px] bg-slate-900/70 p-2 text-white hover:bg-slate-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((p) => (p + 1) % slides.length);
              }}
              aria-label="Next slide"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-[4px] bg-slate-900/70 p-2 text-white hover:bg-slate-900"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
      {section.props.showDots && slides.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(idx);
              }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 w-6 rounded-[4px] ${idx === activeIdx ? 'bg-slate-900' : 'bg-slate-300'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export const SectionRenderer = memo(function SectionRenderer({
  section,
  enableUrlSync = true,
  isSelected = false,
  isMobilePreview = false,
  onSelect,
}: SectionRendererProps) {
  if (!section.visible && !onSelect) return null;
  if (section.mobile.hideOnMobile && isMobilePreview && !onSelect) return null;

  const wrapperClass = onSelect
    ? `relative cursor-pointer transition-all ${
        isSelected ? 'ring-2 ring-emerald-500 ring-offset-2' : 'hover:ring-1 hover:ring-slate-400'
      } ${!section.visible || (isMobilePreview && section.mobile.hideOnMobile) ? 'opacity-40 grayscale' : ''}`
    : section.mobile.hideOnMobile
    ? 'hidden sm:block'
    : '';

  const handleClick = onSelect ? () => onSelect(section.id) : undefined;
  const fontCls = getFontFamilyClass(section.typography.fontFamily);
  const transformCls = getTransformClass(section.typography.textTransform);
  const mwCls = getMaxWidthClass(section.spacing.maxWidth);
  const radCls = getRadiusClass(section.spacing.borderRadius);
  const padStyle = {
    paddingTop: isMobilePreview ? section.mobile.paddingY : section.spacing.paddingTop,
    paddingBottom: isMobilePreview ? section.mobile.paddingY : section.spacing.paddingBottom,
  };
  const alignStyle = {
    textAlign: isMobilePreview ? section.mobile.textAlign : section.typography.textAlign,
  };

  switch (section.type) {
    case 'ANNOUNCEMENT_BAR':
      return (
        <div
          className={`${wrapperClass} ${fontCls}`}
          onClick={handleClick}
          style={{
            backgroundColor: section.colors.bgColor || section.props.bgColor,
            color: section.colors.textColor || section.props.textColor,
          }}
        >
          <div
            className={`mx-auto px-4 font-medium ${mwCls} ${transformCls}`}
            style={{ ...padStyle, ...alignStyle, fontSize: section.typography.bodySize === 'xs' ? '11px' : '13px' }}
          >
            {section.props.text}
          </div>
        </div>
      );

    case 'HERO':
      return (
        <div
          className={`relative overflow-hidden ${wrapperClass} ${fontCls}`}
          onClick={handleClick}
          style={{
            backgroundColor: section.colors.bgColor || section.props.bgColor,
            color: section.colors.textColor || section.props.textColor,
          }}
        >
          {section.props.imageUrl && (
            <img
              src={section.props.imageUrl}
              alt={section.props.heading}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ opacity: Math.max(0.15, (100 - (section.props.overlayOpacity ?? 50)) / 100) }}
            />
          )}
          <div className={`relative z-10 mx-auto px-6 ${mwCls}`} style={{ ...padStyle, ...alignStyle }}>
            <span
              className="inline-block rounded-[4px] border border-emerald-400/50 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase backdrop-blur-sm"
            >
              {section.props.badge || 'AURA MARKET'}
            </span>
            <h1 className={`mt-4 max-w-2xl font-bold tracking-tight ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls} ${alignStyle.textAlign === 'center' ? 'mx-auto' : ''}`}>
              {section.props.heading}
            </h1>
            <p className={`mt-4 max-w-xl text-sm leading-relaxed opacity-90 sm:text-base ${alignStyle.textAlign === 'center' ? 'mx-auto' : ''}`}>
              {section.props.subheading}
            </p>
            <div className="mt-8">
              <Link
                to={section.props.ctaLink || '/collections'}
                onClick={(e) => { if (onSelect) e.preventDefault(); }}
                className={`inline-flex items-center px-6 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${radCls}`}
                style={{
                  backgroundColor: section.colors.buttonBgColor || '#10b981',
                  color: section.colors.buttonTextColor || '#020617',
                }}
              >
                {section.props.ctaText}
              </Link>
            </div>
          </div>
        </div>
      );

    case 'TRUST_BAR': {
      const icons = [Truck, ShieldCheck, RotateCcw, Receipt];
      return (
        <div
          className={`${wrapperClass} border-b border-slate-200 ${fontCls}`}
          onClick={handleClick}
          style={{ backgroundColor: section.colors.bgColor || section.props.bgColor, color: section.colors.textColor }}
        >
          <div className={`mx-auto grid grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 ${mwCls}`} style={padStyle}>
            {section.props.items.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="rounded-[4px] bg-slate-100 p-2 text-slate-800"><Icon className="h-4 w-4" /></div>
                  <div>
                    <p className={`text-xs font-bold ${transformCls}`}>{item.title}</p>
                    <p className="text-[11px] opacity-70">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'BESTSELLER_CAROUSEL':
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor }}>
          <div style={padStyle}>
            <BestsellerCarousel
              title={section.props.title}
              subtitle={section.props.subtitle}
              categoryFilter={section.props.categoryFilter}
              maxItems={section.props.maxItems}
              badgeText={section.props.badgeText}
            />
          </div>
        </div>
      );

    case 'PRODUCT_GRID':
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor }}>
          <div style={padStyle}>
            <ProductCatalog
              title={section.props.title}
              subtitle={section.props.subtitle}
              columns={section.props.columns}
              mobileColumns={section.mobile.columns ?? 2}
              defaultCategory={section.props.categoryFilter}
              maxItems={section.props.maxItems}
              enableUrlSync={enableUrlSync && section.props.showSearch !== false}
              showFilters={section.props.showFilters !== false}
              isMobilePreview={isMobilePreview}
            />
          </div>
        </div>
      );

    case 'REVIEWS_SECTION':
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor || section.props.bgColor, color: section.colors.textColor }}>
          <div className={`mx-auto px-4 sm:px-6 ${mwCls}`} style={padStyle}>
            <div className="mb-6" style={alignStyle}>
              <h2 className={`font-bold ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls}`}>{section.props.heading}</h2>
              <p className="mt-1 text-xs opacity-70">{section.props.subheading}</p>
            </div>
            <div className={`grid gap-4 ${isMobilePreview ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
              {section.props.reviews.map((rev) => (
                <div key={rev.id} className={`border border-slate-300 bg-white p-4 sm:p-5 text-slate-900 ${radCls}`} style={alignStyle}>
                  <div className={`flex gap-0.5 text-amber-400 ${alignStyle.textAlign === 'center' ? 'justify-center' : alignStyle.textAlign === 'right' ? 'justify-end' : 'justify-start'}`}>
                    {Array.from({ length: rev.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">&ldquo;{rev.quote}&rdquo;</p>
                  <p className="mt-4 text-xs font-bold text-slate-900">{rev.author}</p>
                  <p className="font-mono text-[10px] text-slate-500">{rev.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'NEWSLETTER_BANNER':
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor || section.props.bgColor, color: section.colors.textColor || '#ffffff' }}>
          <div className={`mx-auto px-4 sm:px-6 ${mwCls}`} style={{ ...padStyle, ...alignStyle }}>
            <h2 className={`font-bold ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls}`}>{section.props.heading}</h2>
            <p className="mt-2 text-xs opacity-80 sm:text-sm">{section.props.subheading}</p>
            <form onSubmit={(e) => { e.preventDefault(); }} className={`mt-6 flex max-w-md flex-col gap-2 sm:flex-row ${alignStyle.textAlign === 'center' ? 'mx-auto' : ''}`}>
              <input
                type="email"
                placeholder={section.props.placeholder || 'you@example.com'}
                className={`flex-1 border border-slate-600 bg-slate-800 px-3 py-2 text-xs text-white placeholder:text-slate-400 ${radCls}`}
              />
              <button
                type="submit"
                className={`px-5 py-2 text-xs font-semibold ${radCls}`}
                style={{
                  backgroundColor: section.colors.buttonBgColor || '#10b981',
                  color: section.colors.buttonTextColor || '#020617',
                }}
              >
                {section.props.buttonText}
              </button>
            </form>
          </div>
        </div>
      );

    case 'IMAGE_WITH_TEXT': {
      const stack = isMobilePreview ? section.mobile.stackVertical !== false : false;
      const reversed = section.props.imagePosition === 'right';
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor || section.props.bgColor, color: section.colors.textColor }}>
          <div className={`mx-auto grid items-center gap-8 px-4 sm:px-6 ${mwCls} ${stack ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`} style={padStyle}>
            <div className={reversed && !stack ? 'md:order-2' : ''}>
              <img src={section.props.imageUrl} alt={section.props.heading} className={`h-64 w-full border border-slate-300 object-cover sm:h-80 ${radCls}`} />
            </div>
            <div className="space-y-4" style={alignStyle}>
              {section.props.eyebrow && <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-600 uppercase">{section.props.eyebrow}</p>}
              <h2 className={`font-bold ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls}`}>{section.props.heading}</h2>
              <p className="text-sm leading-relaxed opacity-80">{section.props.body}</p>
              <Link
                to={section.props.ctaLink || '/collections'}
                onClick={(e) => { if (onSelect) e.preventDefault(); }}
                className={`inline-flex items-center px-5 py-2 text-xs font-semibold ${radCls}`}
                style={{
                  backgroundColor: section.colors.buttonBgColor || '#0f172a',
                  color: section.colors.buttonTextColor || '#ffffff',
                }}
              >
                {section.props.ctaText}
              </Link>
            </div>
          </div>
        </div>
      );
    }

    case 'IMAGE_CAROUSEL':
      return <div className={wrapperClass} onClick={handleClick}><ImageCarouselBlock section={section} isMobilePreview={isMobilePreview} /></div>;

    case 'RICH_TEXT':
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor || section.props.bgColor, color: section.colors.textColor }}>
          <div className={`mx-auto px-4 sm:px-6 ${mwCls}`} style={{ ...padStyle, ...alignStyle }}>
            <h2 className={`font-bold ${getHeadingSizeClass(section.typography.headingSize)} ${transformCls}`}>{section.props.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed opacity-80">{section.props.body}</p>
          </div>
        </div>
      );

    case 'SIMPLE_IMAGE': {
      const ratioClass = section.props.aspectRatio === '4/3' ? 'aspect-[4/3]' : section.props.aspectRatio === '21/9' ? 'aspect-[21/9]' : 'aspect-video';
      return (
        <div className={`${wrapperClass} ${fontCls}`} onClick={handleClick} style={{ backgroundColor: section.colors.bgColor }}>
          <div className={`mx-auto px-4 sm:px-6 ${mwCls}`} style={padStyle}>
            <div className={`overflow-hidden border border-slate-300 bg-slate-200 ${ratioClass} ${radCls}`}>
              <img src={section.props.imageUrl} alt={section.props.altText} className="h-full w-full object-cover" />
            </div>
            {section.props.caption && <p className="mt-2 font-mono text-xs opacity-70" style={alignStyle}>{section.props.caption}</p>}
          </div>
        </div>
      );
    }
  }
});
