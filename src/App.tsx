import { useCallback, useEffect, useRef, useState } from "react";
import { CartProvider } from "./context/CartContext";
import { useCart } from "./context/useCart";
import { NAV_ITEMS, type PageRoute } from "./data/products";
import NavBar from "./components/NavBar";
import PageDots from "./components/PageDots";
import MarqueeBar from "./components/MarqueeBar";
import Footer from "./components/Footer";
import HoneyPage from "./pages/HoneyPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace("#", "");
  if (hash === "about" || hash === "contact" || hash === "honey") {
    return hash;
  }
  return "honey";
}

function StorefrontShell() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [direction, setDirection] = useState<"down" | "up">("down");
  const { isCartOpen } = useCart();
  const lastNavTimeRef = useRef(0);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage((prev) => {
      const prevIdx = NAV_ITEMS.findIndex((i) => i.id === prev);
      const nextIdx = NAV_ITEMS.findIndex((i) => i.id === page);
      setDirection(nextIdx >= prevIdx ? "down" : "up");
      return page;
    });
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage((prev) => {
        const prevIdx = NAV_ITEMS.findIndex((i) => i.id === prev);
        const nextIdx = NAV_ITEMS.findIndex((i) => i.id === next);
        setDirection(nextIdx >= prevIdx ? "down" : "up");
        return next;
      });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Allow wheel-down on the 100vh hero to step to About Us, and ArrowUp/Down between sections
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (isCartOpen || currentPage !== "honey") return;
      if (window.innerWidth < 1024) return;
      const now = Date.now();
      if (now - lastNavTimeRef.current < 650) return;
      if (e.deltaY > 36) {
        lastNavTimeRef.current = now;
        navigate("about");
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isCartOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const idx = NAV_ITEMS.findIndex((i) => i.id === currentPage);
      if (e.key === "ArrowDown" && idx < NAV_ITEMS.length - 1) {
        if (currentPage === "honey") {
          e.preventDefault();
          navigate(NAV_ITEMS[idx + 1].id);
        }
      } else if (e.key === "ArrowUp" && idx > 0 && window.scrollY <= 2) {
        e.preventDefault();
        navigate(NAV_ITEMS[idx - 1].id);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [currentPage, isCartOpen, navigate]);

  const isHero = currentPage === "honey";
  const pageAnimClass =
    direction === "down" ? "animate-page-down" : "animate-page-up";

  return (
    <div
      className={`min-h-screen flex flex-col justify-between bg-[var(--background)] ${
        isHero ? "lg:h-screen lg:overflow-hidden" : ""
      }`}
    >
      <NavBar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1 flex items-center justify-center relative min-h-0">
        <div key={currentPage} className={`w-full ${pageAnimClass}`}>
          {currentPage === "honey" && <HoneyPage />}
          {currentPage === "about" && <AboutPage />}
          {currentPage === "contact" && <ContactPage />}
        </div>
        <PageDots currentPage={currentPage} onNavigate={navigate} />
      </main>

      <div className="shrink-0">
        <MarqueeBar
          items={[
            "Raasney's Honey",
            "Pure Ghanaian Wildflower",
            "100% Raw & Unfiltered",
            "1000ml & 500ml Bottles",
            "Non-Perishable",
            "Affordable Prices",
          ]}
          speedSeconds={30}
          reverse={false}
        />
        {currentPage === "contact" && <Footer onNavigate={navigate} />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StorefrontShell />
    </CartProvider>
  );
}
