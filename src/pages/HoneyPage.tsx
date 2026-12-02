import { useState } from "react";
import { BagIcon, StarIcon } from "../components/Icons";
import { useCart } from "../context/useCart";
import { PRODUCT_VARIANTS, type ProductVariant } from "../data/products";

/**
 * Single-product 100vh hero page matching the Figma storefront:
 * yellow-circle bottle showcase on the left, reviews/copy/price/CTA and
 * interactive two-bottle variant selector on the right.
 */
export default function HoneyPage() {
  const [selectedId, setSelectedId] = useState<ProductVariant["id"]>("large");
  const { addToCart } = useCart();

  const activeVariant =
    PRODUCT_VARIANTS.find((v) => v.id === selectedId) ?? PRODUCT_VARIANTS[0];

  return (
    <section
      aria-labelledby="product-title"
      className="relative w-full max-w-5xl mx-auto px-6 py-4 md:py-6 grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12"
    >
      {/* Decorative soft spheres matching the Figma background */}
      <span
        aria-hidden="true"
        className="hidden md:block absolute left-4 bottom-8 w-20 h-20 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute left-2 bottom-4 w-7 h-7 rounded-full bg-gradient-to-br from-black/[0.04] to-transparent pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute right-8 top-12 w-24 h-24 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute right-10 top-6 w-8 h-8 rounded-full bg-gradient-to-br from-black/[0.04] to-transparent pointer-events-none"
      />

      {/* Left Column: Bottle Placeholder over Yellow Circle */}
      <div className="md:col-span-6 relative flex items-center justify-center min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
        <div
          aria-hidden="true"
          className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full bg-[var(--accent)] shadow-[0_20px_50px_rgba(249,185,22,0.22)] transition-transform duration-300"
        />
        <img
          src={activeVariant.image}
          alt={`${activeVariant.name} ${activeVariant.sizeLabel} bottle`}
          className={`absolute w-auto object-contain drop-shadow-[0_20px_30px_rgba(32,31,30,0.28)] transition-all duration-300 ${
            activeVariant.id === "large"
              ? "h-[300px] sm:h-[380px] lg:h-[440px] scale-100"
              : "h-[260px] sm:h-[330px] lg:h-[380px] scale-95"
          }`}
        />
      </div>

      {/* Right Column: Reviews, Title, Description, Price, Add to Cart & 2-Bottle Selector */}
      <div className="md:col-span-6 flex flex-col items-start text-left max-w-md mx-auto md:mx-0">
        {/* Reviews */}
        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <span>Reviews</span>
          <div
            className="flex items-center gap-1 text-[var(--accent)]"
            aria-label={`Rated ${activeVariant.rating} out of 5`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                filled={star <= Math.round(activeVariant.rating)}
                className="w-3.5 h-3.5"
              />
            ))}
          </div>
        </div>

        {/* Product Title */}
        <h1
          id="product-title"
          className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.06] text-[var(--primary-color)] uppercase"
        >
          RAASNEY&apos;S
          <br />
          HONEY
        </h1>

        {/* Dynamic Description */}
        <p className="mt-3 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          {activeVariant.description}
        </p>

        {/* Dynamic Price */}
        <div className="mt-4 text-xl sm:text-2xl font-extrabold text-[var(--primary-color)]">
          GH₵{activeVariant.price}
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={() => addToCart(activeVariant.id)}
          className="mt-4 inline-flex items-center gap-4 bg-[var(--primary-color)] text-white text-xs sm:text-sm font-semibold pl-6 pr-3 py-2.5 rounded-full shadow-[0_8px_20px_rgba(32,31,30,0.18)] hover:bg-black/85 active:scale-[0.98] transition-all"
        >
          <span>Add to cart</span>
          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
            <BagIcon className="w-3.5 h-3.5 text-white" />
          </span>
        </button>

        {/* Two Bottle Thumbnail Switcher with Underline Indicator */}
        <div
          role="radiogroup"
          aria-label="Choose bottle size"
          className="mt-7 grid grid-cols-2 gap-4 w-44 sm:w-48"
        >
          {PRODUCT_VARIANTS.map((variant) => {
            const isSelected = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${variant.sizeLabel} bottle — GH₵${variant.price}`}
                onClick={() => setSelectedId(variant.id)}
                className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary-color)] rounded-md"
              >
                <div className="h-16 sm:h-[72px] flex items-end justify-center">
                  <img
                    src={variant.image}
                    alt={`${variant.sizeLabel} bottle`}
                    className={`w-auto object-contain transition-transform duration-200 ${
                      variant.id === "large" ? "h-16 sm:h-[72px]" : "h-13 sm:h-14"
                    } ${
                      isSelected
                        ? "scale-105 opacity-100"
                        : "opacity-75 group-hover:opacity-100 group-hover:scale-105"
                    }`}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className={`w-full h-[3px] rounded-full transition-colors ${
                    isSelected
                      ? "bg-[var(--primary-color)]"
                      : "bg-black/15 group-hover:bg-black/30"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
