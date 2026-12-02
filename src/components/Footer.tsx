import logoSvg from "../assets/Raasney Logo.svg";
import { NAV_ITEMS, type PageRoute } from "../data/products";

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

/** Brand footer matching the Contact Us screen's dark bottom section. */
export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-[var(--primary-color)] text-white/80 px-6 py-10 border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <a
            href="#honey"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("honey");
            }}
            aria-label="Raasney Honey home"
          >
            <img
              src={logoSvg}
              alt="Raasney"
              className="h-48 w-auto brightness-0 invert"
            />
          </a>

          <ul className="flex items-center gap-3 text-xs font-medium">
            {NAV_ITEMS.map((item, idx) => (
              <li key={item.id} className="flex items-center gap-3">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="hover:text-white text-2xl transition-colors"
                >
                  {item.label}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-[var(--accent)]"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <p>© {new Date().getFullYear()} Raasney. All rights reserved.</p>
          <div className="flex items-center gap-3" aria-label="Social links">
            {["in", "f", "ig", "x"].map((label) => (
              <a
                key={label}
                href={`#${label}`}
                onClick={(e) => e.preventDefault()}
                aria-label={`Raasney on ${label}`}
                className="w-6 h-6 rounded bg-white text-[var(--primary-color)] font-bold text-[10px] flex items-center justify-center hover:bg-[var(--accent)] transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
