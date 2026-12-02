import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { BagIcon, StarIcon } from "../components/Icons";
import { useCart } from "../context/useCart";
import { PRODUCT_VARIANTS, type ProductVariant } from "../data/products";

/**
 * Single-product 100vh hero page matching the Figma storefront:
 * pointer-reactive depth, animated bottle swaps, and a sliding variant selector.
 */
export default function HoneyPage() {
  const [selectedId, setSelectedId] = useState<ProductVariant["id"]>("large");
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLElement>(null);

  const selectedIndex = Math.max(
    0,
    PRODUCT_VARIANTS.findIndex((v) => v.id === selectedId)
  );
  const activeVariant = PRODUCT_VARIANTS[selectedIndex] ?? PRODUCT_VARIANTS[0];

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", px.toFixed(3));
    el.style.setProperty("--py", py.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  const handleAddToCart = () => {
    addToCart(activeVariant.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="product-title"
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative w-full max-w-5xl mx-auto px-6 py-4 md:py-6 grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12"
    >
      {/* Decorative floating spheres with subtle pointer parallax */}
      <span
        aria-hidden="true"
        style={{
          transform:
            "translate3d(calc(var(--px) * 18px), calc(var(--py) * 14px), 0)",
        }}
        className="hidden md:block absolute left-4 bottom-8 w-20 h-20 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none transition-transform duration-300 ease-out"
      >
        <span className="block w-full h-full rounded-full animate-sphere" />
      </span>
      <span
        aria-hidden="true"
        style={{
          transform:
            "translate3d(calc(var(--px) * 10px), calc(var(--py) * 8px), 0)",
        }}
        className="hidden md:block absolute left-2 bottom-4 w-7 h-7 rounded-full bg-gradient-to-br from-black/[0.04] to-transparent pointer-events-none transition-transform duration-300 ease-out"
      >
        <span className="block w-full h-full rounded-full animate-sphere-alt" />
      </span>
      <span
        aria-hidden="true"
        style={{
          transform:
            "translate3d(calc(var(--px) * -16px), calc(var(--py) * -12px), 0)",
        }}
        className="hidden md:block absolute right-8 top-12 w-24 h-24 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none transition-transform duration-300 ease-out"
      >
        <span className="block w-full h-full rounded-full animate-sphere-alt" />
      </span>
      <span
        aria-hidden="true"
        style={{
          transform:
            "translate3d(calc(var(--px) * -9px), calc(var(--py) * -8px), 0)",
        }}
        className="hidden md:block absolute right-10 top-6 w-8 h-8 rounded-full bg-gradient-to-br from-black/[0.04] to-transparent pointer-events-none transition-transform duration-300 ease-out"
      >
        <span className="block w-full h-full rounded-full animate-sphere" />
      </span>

      {/* Left Column: Bottle over Yellow Circle */}
      <div className="md:col-span-6 relative flex items-center justify-center min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
        <div
          aria-hidden="true"
          style={{
            transform:
              "translate3d(calc(var(--px) * -10px), calc(var(--py) * -8px), 0)",
          }}
          className="transition-transform duration-300 ease-out"
        >
          <div
            className={`rounded-full bg-[var(--accent)] shadow-[0_20px_50px_rgba(249,185,22,0.24)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              activeVariant.id === "large"
                ? "w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 scale-100"
                : "w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 scale-[0.92]"
            }`}
          />
        </div>

        <div
          style={{
            transform:
              "translate3d(calc(var(--px) * 14px), calc(var(--py) * 10px), 0)",
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300 ease-out"
        >
          <img
            key={activeVariant.id}
            src={activeVariant.image}
            alt={`${activeVariant.name} ${activeVariant.sizeLabel} bottle`}
            className={`animate-bottle-swap w-auto object-contain drop-shadow-[0_22px_32px_rgba(32,31,30,0.28)] ${
              activeVariant.id === "large"
                ? "h-[300px] sm:h-[380px] lg:h-[440px]"
                : "h-[260px] sm:h-[330px] lg:h-[380px]"
            }`}
          />
        </div>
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
        <p
          key={`desc-${activeVariant.id}`}
          className="animate-copy-swap mt-3 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed"
        >
          {activeVariant.description}
        </p>

        {/* Dynamic Price */}
        <div
          key={`price-${activeVariant.id}`}
          className="animate-copy-swap mt-4 text-xl sm:text-2xl font-extrabold text-[var(--primary-color)]"
        >
          GH₵{activeVariant.price}
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-4 inline-flex items-center gap-4 bg-[var(--primary-color)] text-white text-xs sm:text-sm font-semibold pl-6 pr-3 py-2.5 rounded-full shadow-[0_8px_20px_rgba(32,31,30,0.18)] hover:bg-black/85 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all"
        >
          <span>{justAdded ? "Added ✓" : "Add to cart"}</span>
          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
            <BagIcon className="w-3.5 h-3.5 text-white" />
          </span>
        </button>

        {/* Two Bottle Thumbnail Switcher with Smooth Sliding Underline */}
        <div className="mt-7 w-44 sm:w-48">
          <div
            role="radiogroup"
            aria-label="Choose bottle size"
            className="grid grid-cols-2 gap-4"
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
                  className="group flex flex-col items-center pb-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary-color)] rounded-md"
                >
                  <div className="h-16 sm:h-[72px] flex items-end justify-center">
                    <img
                      src={variant.image}
                      alt={`${variant.sizeLabel} bottle`}
                      className={`w-auto object-contain transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        variant.id === "large" ? "h-16 sm:h-[72px]" : "h-13 sm:h-14"
                      } ${
                        isSelected
                          ? "scale-105 opacity-100"
                          : "opacity-70 group-hover:opacity-100 group-hover:scale-105"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sliding Track + Active Indicator */}
          <div className="relative h-[3px] w-full rounded-full bg-black/15 overflow-hidden">
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${selectedIndex * 100}%)`,
              }}
              className="absolute top-0 left-0 h-full w-1/2 rounded-full bg-[var(--primary-color)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
