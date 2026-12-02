const MARQUEE_WORDS = [
  "HONEY",
  "RAASNEY",
  "HONEY",
  "RAASNEY",
  "HONEY",
  "RAASNEY",
];

/** Full-width dark marquee bar anchored at the bottom of the 100vh storefront. */
export default function MarqueeBar() {
  return (
    <div className="w-full bg-[var(--primary-color)] text-white py-3.5 overflow-hidden select-none">
      <div className="animate-marquee flex items-center">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="flex items-center shrink-0"
          >
            {MARQUEE_WORDS.map((word, idx) => (
              <div key={`${copyIndex}-${idx}`} className="flex items-center">
                <span className="px-8 sm:px-10 whitespace-nowrap uppercase tracking-[0.14em] text-sm sm:text-base font-medium text-white">
                  {word}
                </span>
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-white shrink-0"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
