import { useEffect, useState } from "react";
import { CartProvider } from "./context/CartContext";
import type { PageRoute } from "./data/products";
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

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getInitialRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <CartProvider>
      <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col justify-between bg-[var(--background)]">
        <NavBar currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1 flex items-center justify-center relative min-h-0">
          {currentPage === "honey" && <HoneyPage />}
          {currentPage === "about" && <AboutPage />}
          {currentPage === "contact" && <ContactPage />}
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
    </CartProvider>
  );
}
