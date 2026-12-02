import { useEffect, useRef, useState } from "react";
import logoSvg from "../assets/Raasney Logo.svg";
import { NAV_ITEMS, type PageRoute } from "../data/products";
import { useCart } from "../context/useCart";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";
import CartModal from "./CartModal";

interface NavBarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

/**
 * Floating pill navigation bar:
 * - Left: Brand logo
 * - Center (desktop): True-centered pill-grouped nav links
 * - Right: Cart trigger, followed by rounded hamburger menu on mobile
 */
export default function NavBar({ currentPage, onNavigate }: NavBarProps) {
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  const { isCartOpen, totalItems, toggleCart } = useCart();
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const navWrapperRef = useRef<HTMLDivElement>(null);

  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    setIsNavMenuOpen(false);
  };

  // Close mobile menu on Escape or click/tap outside the navbar
  useEffect(() => {
    if (!isNavMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsNavMenuOpen(false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!navWrapperRef.current?.contains(e.target as Node)) {
        setIsNavMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isNavMenuOpen]);

  return (
    <header className="w-full px-4 pt-4 sm:px-6 sm:pt-5 relative z-30">
      <div ref={navWrapperRef} className="max-w-5xl mx-auto relative">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between md:grid md:grid-cols-3 bg-[var(--surface)] rounded-full px-5 sm:px-7 py-2.5 shadow-[0_4px_20px_rgba(32,31,30,0.06)] border border-black/5"
        >
          {/* Left Zone: Brand Logo */}
          <a
            href="#honey"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("honey");
            }}
            aria-label="Raasney Honey home"
            className="justify-self-start flex items-center shrink-0"
          >
            <img
              src={logoSvg}
              alt="Raasney"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Center Zone: Desktop True-Centered Pill-Grouped Nav Links */}
          <ul className="hidden md:flex justify-self-center items-center gap-3 px-5 py-1.5 rounded-full bg-[var(--background)] border border-black/5 text-sm font-medium text-[var(--text-muted)]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id} className="flex items-center gap-3">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`whitespace-nowrap transition-colors hover:text-[var(--primary-color)] ${
                      isActive ? "text-[var(--primary-color)] font-bold" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                  {idx < NAV_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Zone: Cart Trigger + Mobile Rounded Hamburger (after Cart) */}
          <div className="justify-self-end flex items-center gap-2 shrink-0">
            <button
              ref={cartButtonRef}
              type="button"
              aria-label={`Toggle cart (${totalItems} item${totalItems === 1 ? "" : "s"})`}
              aria-expanded={isCartOpen}
              onClick={() => {
                setIsNavMenuOpen(false);
                toggleCart();
              }}
              className="relative p-2 rounded-full text-[var(--primary-color)] hover:bg-black/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
            >
              <BagIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span
                  key={totalItems}
                  className="animate-badge-pop absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--accent)] text-[var(--primary-color)] text-[10px] font-bold flex items-center justify-center leading-none"
                >
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={isNavMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isNavMenuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setIsNavMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-[var(--background)] border border-black/10 text-[var(--primary-color)] hover:bg-black/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
            >
              {isNavMenuOpen ? (
                <CloseIcon className="w-4 h-4" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Centered Blurred-Backdrop Cart & Checkout Modal */}
        <CartModal triggerRef={cartButtonRef} />

        {/* Mobile Navigation Menu */}
        {isNavMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden absolute right-0 left-0 mt-2.5 bg-[var(--surface)] rounded-2xl p-3 shadow-[0_16px_40px_rgba(32,31,30,0.14)] border border-black/5 animate-modal-pop"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--primary-color)] text-white font-semibold"
                          : "text-[var(--text)] hover:bg-black/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
