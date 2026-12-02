import { NAV_ITEMS, type PageRoute } from "../data/products";

interface PageDotsProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

/** Vertical pagination dots pinned to the right edge on desktop viewports. */
export default function PageDots({ currentPage, onNavigate }: PageDotsProps) {
  return (
    <nav
      aria-label="Page sections"
      className="hidden lg:flex flex-col items-center gap-2.5 fixed right-8 top-1/2 -translate-y-1/2 z-20"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = currentPage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to ${item.label}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
            className={`rounded-full transition-all ${
              isActive
                ? "w-2.5 h-2.5 bg-[var(--primary-color)]"
                : "w-1.5 h-1.5 bg-black/25 hover:bg-black/50"
            }`}
          />
        );
      })}
    </nav>
  );
}
