import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { BagIcon, StarIcon } from "../components/Icons";
import { useCart } from "../context/useCart";
import { PRODUCT_VARIANTS, type ProductVariant } from "../data/products";

/**
 * Single-product 100vh hero page:
 * pointer-reactive depth, cross-morphing bottle stage, and an interactive
 * honey-fill volume slider (500ml <-> 1000ml).
 */
export default function HoneyPage() {
  const [selectedId, setSelectedId] = useState<ProductVariant["id"]>("large");
  const [justAdded, setJustAdded] = useState(false);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeVariant =
    PRODUCT_VARIANTS.find((v) => v.id === selectedId) ?? PRODUCT_VARIANTS[0];
  const fillPercent = selectedId === "large" ? 100 : 50;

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

  const updateVariantFromTrackX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    setSelectedId(ratio < 0.75 ? "small" : "large");
  };

  const handleTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDraggingSlider(true);
    updateVariantFromTrackX(e.clientX);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
  };

  const handleTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    updateVariantFromTrackX(e.clientX);
  };

  const handleTrackPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    setIsDraggingSlider(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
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

      {/* Left Column: Pre-mounted Bottles Cross-Morphing over Yellow Circle */}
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
            className={`w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full bg-[var(--accent)] shadow-[0_20px_50px_rgba(249,185,22,0.24)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              selectedId === "large" ? "scale-100" : "scale-[0.88]"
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
          {PRODUCT_VARIANTS.map((variant) => {
            const isActive = variant.id === selectedId;
            return (
              <img
                key={variant.id}
                src={variant.image}
                alt={`${variant.name} ${variant.sizeLabel} bottle`}
                aria-hidden={!isActive}
                className={`absolute w-auto object-contain drop-shadow-[0_22px_32px_rgba(32,31,30,0.28)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  variant.id === "large"
                    ? "h-[300px] sm:h-[380px] lg:h-[440px]"
                    : "h-[260px] sm:h-[330px] lg:h-[380px]"
                } ${
                  isActive
                    ? "opacity-100 scale-100 translate-y-0 blur-0"
                    : "opacity-0 scale-90 translate-y-4 blur-[2px]"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Right Column: Reviews, Title, Description, Price, Add to Cart & Honey-Fill Slider */}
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

        {/* Honey-Fill Progress Slider (500ml <-> 1000ml) */}
        <div className="mt-5 w-full max-w-[260px]">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
            <span>Volume</span>
            <span className="text-[var(--primary-color)] font-bold">
              {activeVariant.sizeLabel}
            </span>
          </div>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Bottle volume"
            aria-valuemin={500}
            aria-valuemax={1000}
            aria-valuenow={selectedId === "large" ? 1000 : 500}
            aria-valuetext={`${activeVariant.sizeLabel} — GH₵${activeVariant.price}`}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedId("small");
              } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedId("large");
              }
            }}
            className="relative h-3 rounded-full bg-black/10 cursor-pointer touch-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary-color)]"
          >
            {/* Amber Honey Fill Bar */}
            <div
              style={{ width: `${fillPercent}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />

            {/* 500ml & 1000ml Snap Dots */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/80 pointer-events-none"
            />

            {/* Animated Thumb */}
            <span
              aria-hidden="true"
              style={{ left: `${fillPercent}%` }}
              className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[var(--primary-color)] border-[3px] border-[var(--surface)] shadow-[0_3px_10px_rgba(32,31,30,0.28)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isDraggingSlider ? "scale-115" : "hover:scale-110"
              }`}
            />
          </div>

          {/* Clickable Snap Labels */}
          <div className="relative h-6 mt-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSelectedId("small")}
              className={`absolute left-1/2 -translate-x-1/2 transition-colors ${
                selectedId === "small"
                  ? "text-[var(--primary-color)] font-bold"
                  : "text-[var(--text-muted)] hover:text-[var(--primary-color)]"
              }`}
            >
              500ml
            </button>
            <button
              type="button"
              onClick={() => setSelectedId("large")}
              className={`absolute right-0 transition-colors ${
                selectedId === "large"
                  ? "text-[var(--primary-color)] font-bold"
                  : "text-[var(--text-muted)] hover:text-[var(--primary-color)]"
              }`}
            >
              1000ml
            </button>
          </div>
        </div>

        {/* Add to Cart CTA */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-5 inline-flex items-center gap-4 bg-[var(--primary-color)] text-white text-xs sm:text-sm font-semibold pl-6 pr-3 py-2.5 rounded-full shadow-[0_8px_20px_rgba(32,31,30,0.18)] hover:bg-black/85 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all"
        >
          <span>{justAdded ? "Added ✓" : "Add to cart"}</span>
          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
            <BagIcon className="w-3.5 h-3.5 text-white" />
          </span>
        </button>
      </div>
    </section>
  );
}
