import bottle1000mlImg from "../assets/bottle-1000ml.png";
import bottle500mlImg from "../assets/bottle-500ml.png";
import { ABOUT_BENEFITS } from "../data/products";

/**
 * About Us page with brand story, dual-bottle showcase, and 3 core honey benefits.
 */
export default function AboutPage() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative w-full max-w-5xl mx-auto px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-10"
    >
      {/* Decorative bubbles */}
      <span
        aria-hidden="true"
        className="animate-sphere hidden md:block absolute left-10 bottom-10 w-16 h-16 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="animate-sphere-alt hidden md:block absolute right-12 top-10 w-20 h-20 rounded-full bg-gradient-to-br from-black/[0.05] to-transparent pointer-events-none"
      />

      {/* Left Column: Brand Story */}
      <div className="lg:col-span-4 text-left animate-stagger-up">
        <h1
          id="about-title"
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--primary-color)] uppercase"
        >
          ABOUT US
        </h1>
        <p className="mt-4 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          Welcome to Raasney, a Ghanaian honey experience crafted from the heart
          of our land. Our honey is collected from bees that wander Ghana&apos;s
          wild blossoms, creating flavours shaped by forest, savannah, and
          sunshine. Each jar reflects the quiet work of nature and the
          traditional skill of local beekeepers who value purity over haste. At
          Raasney, honey isn&apos;t simply produced, it&apos;s nurtured,
          respected, and presented in its most authentic form. Taste a golden
          expression of Ghana, one drop at a time.
        </p>
      </div>

      {/* Center Column: Dual Bottles Over Yellow Circle */}
      <div
        className="lg:col-span-5 relative flex items-center justify-center min-h-[280px] sm:min-h-[340px] animate-stagger-up"
        style={{ animationDelay: "90ms" }}
      >
        <div
          aria-hidden="true"
          className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[var(--accent)] shadow-[0_20px_50px_rgba(249,185,22,0.22)]"
        />
        <img
          src={bottle1000mlImg}
          alt="Raasney 1000ml honey bottle"
          className="absolute h-64 sm:h-76 translate-x-7 -translate-y-2 object-contain drop-shadow-[0_18px_28px_rgba(32,31,30,0.28)]"
        />
        <img
          src={bottle500mlImg}
          alt="Raasney 500ml honey bottle"
          className="absolute h-52 sm:h-60 -translate-x-9 translate-y-4 object-contain drop-shadow-[0_18px_28px_rgba(32,31,30,0.32)]"
        />
      </div>

      {/* Right Column: Three Stacked Benefits */}
      <div className="lg:col-span-3 divide-y divide-black/10">
        {ABOUT_BENEFITS.map((benefit, idx) => (
          <div
            key={benefit.title}
            className="py-4 first:pt-0 last:pb-0 animate-stagger-up"
            style={{ animationDelay: `${140 + idx * 75}ms` }}
          >
            <h2 className="text-xs font-extrabold tracking-wider text-[var(--primary-color)] uppercase">
              {benefit.title}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
