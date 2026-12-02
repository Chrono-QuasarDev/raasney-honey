interface MarqueeProps {
  items: string[];
  speedSeconds?: number;
  reverse?: boolean;
}

export default function MarqueeBar({
  items,
  speedSeconds = 20,
  reverse = false,
}: MarqueeProps) {
  return (
      <div className="w-full bg-[var(--primary-color)] py-3.5 overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] group">
        <div
          className="flex w-max group-hover:[animation-play-state:paused] items-center"
          style={{
            animation: `marquee-scroll ${speedSeconds}s linear infinite`,
            animationDirection: reverse ? "reverse" : "normal",
        }}
      >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1}
              className="flex items-center shrink-0"
            >
              {items.map((word, idx) => (
                <div
                  key={`${copyIndex}-${idx}`}
                    className="flex items-center whitespace-nowrap"
              >
                    <span className="px-6 sm:px-8 whitespace-nowrap uppercase tracking-[0.14em] text-sm sm:text-base font-medium text-white">
                      {word}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"
                    />
                </div>
              ))}
            </div>
          ))}
        </div>

        <style>{`
        @keyframes marquee-scroll {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
      `}</style>
      </div>
      );
}
