import { useRef, useState } from "react";
import logoSvg from "../assets/Raasney Logo.svg";
import { NAV_ITEMS, type PageRoute } from "../data/products";
import { useCart } from "../context/useCart";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";
import CartModal from "./CartModal";

interface NavBarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

/** Floating pill navigation bar with mobile drawer, centered brand logo, and anchored cart popup. */
export default function NavBar({ currentPage, onNavigate }: NavBarProps) {
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  const { isCartOpen, totalItems, toggleCart } = useCart();
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    setIsNavMenuOpen(false);
  };

  return (
    <header className="w-full px-4 pt-4 sm:px-6 sm:pt-5 relative z-30">
      <div className="max-w-5xl mx-auto relative">
        <nav
          aria-label="Main navigation"
          className="grid grid-cols-3 items-center bg-[var(--surface)] rounded-full px-5 sm:px-8 py-2.5 shadow-[0_4px_20px_rgba(32,31,30,0.06)] border border-black/5"
        >
          {/* Left Zone: Mobile Hamburger / Desktop Links */}
          <div className="justify-self-start flex items-center">
            <button
              type="button"
              aria-label={isNavMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isNavMenuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setIsNavMenuOpen((prev) => !prev)}
              className="md:hidden p-2 -ml-2 rounded-full text-[var(--primary-color)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
            >
              {isNavMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon />}
            </button>

            <ul className="hidden md:flex items-center gap-3 text-sm md:text-[15px] font-medium text-[var(--text-muted)]">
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
                        isActive
                          ? "text-[var(--primary-color)] font-bold"
                          : ""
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
          </div>

          {/* Center Zone: Brand Logo */}
          <a
            href="#honey"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("honey");
            }}
            aria-label="Raasney Honey home"
            className="justify-self-center flex items-center"
          >
            <img
              src={logoSvg}
              alt="Raasney"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          {/* Right Zone: Cart Trigger */}
          <div className="justify-self-end flex items-center">
            <button
              ref={cartButtonRef}
              type="button"
              aria-label={`Toggle cart (${totalItems} item${totalItems === 1 ? "" : "s"})`}
              aria-expanded={isCartOpen}
              onClick={toggleCart}
              className="relative p-2 -mr-2 rounded-full text-[var(--primary-color)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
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
          </div>
        </nav>

        {/* Anchored Cart & Checkout Popup */}
        <CartModal triggerRef={cartButtonRef} />

        {/* Mobile Navigation Drawer */}
        {isNavMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden mt-2 bg-[var(--surface)] rounded-2xl p-4 shadow-[0_10px_30px_rgba(32,31,30,0.1)] border border-black/5"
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
                      className={`block px-4 py-2.5 rounded-xl text-base transition-colors ${
                        isActive
                          ? "bg-[var(--primary-color)] text-white font-semibold"
                          : "text-[var(--text)] hover:bg-black/5"
                      }`}
                    >
                      {item.label}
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
