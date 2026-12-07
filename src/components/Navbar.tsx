"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", targetId: "top" },
  { label: "Purity", targetId: "heritage" },
  { label: "Craft", targetId: "taste-profile" },
  { label: "Nutrition", targetId: "purity" },
  { label: "Portfolio", targetId: "portfolio" },
  { label: "Ritual", targetId: "ritual" },
  { label: "Where to Buy", targetId: "boutiques" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("top");
      if (!hero) {
        setScrolledPastHero(window.scrollY > 80);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setScrolledPastHero(rect.bottom <= 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleScrollTo = (targetId: string) => {
    setMobileOpen(false);
    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolledPastHero
          ? "bg-[#fff8f5]/65 backdrop-blur-xl border-b border-[#ffdbcc]/60 shadow-[0_4px_24px_rgba(158,62,0,0.08)]"
          : "bg-transparent border-b border-transparent shadow-none"
      }`}
    >
      <div className="h-20 max-w-[1280px] mx-auto px-margin flex items-center justify-between gap-gutter">
        <button
          type="button"
          onClick={() => handleScrollTo("top")}
          className="flex items-center gap-space-sm text-left cursor-pointer group"
        >
          <span
            className={`font-headline-md text-[20px] tracking-[0.03em] transition-colors leading-none font-bold ${
              scrolledPastHero
                ? "text-[#9e3e00] group-hover:text-[#c64f00]"
                : "text-white drop-shadow-[0_2px_8px_rgba(123,47,0,0.4)] group-hover:text-[#FFE3D1]"
            }`}
          >
            FRUITA VITALS
          </span>
          <span
            className={`hidden sm:inline-block font-headline-md italic text-[14px] tracking-wide border-l pl-space-sm transition-colors ${
              scrolledPastHero
                ? "text-[#7b2f00] border-[#9e3e00]/30"
                : "text-[#FFE3D1] border-white/40 drop-shadow-[0_1px_6px_rgba(123,47,0,0.35)]"
            }`}
          >
            Nesfruita
          </span>
        </button>

        {/* Desktop Menu */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-space-sm"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              onClick={() => handleScrollTo(item.targetId)}
              className={`font-label-lg text-[12px] uppercase tracking-[0.12em] font-semibold px-space-sm py-space-xs rounded-full transition-all cursor-pointer ${
                scrolledPastHero
                  ? "text-[#7b2f00] hover:text-[#9e3e00] hover:bg-[#fff8f5]/60"
                  : "text-white/95 hover:text-white hover:bg-white/15 drop-shadow-[0_1px_4px_rgba(123,47,0,0.35)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => handleScrollTo("portfolio")}
            className={`hidden sm:inline-flex items-center justify-center font-label-lg text-[12px] uppercase tracking-[0.12em] px-space-md py-2 rounded-full transition-all font-semibold cursor-pointer ${
              scrolledPastHero
                ? "bg-gradient-to-r from-[#9e3e00] to-[#c64f00] text-[#fff8f5] hover:from-[#7b2f00] hover:to-[#9e3e00] shadow-[0_4px_16px_rgba(158,62,0,0.28)]"
                : "bg-white/20 hover:bg-white/30 text-white border border-white/45 backdrop-blur-sm"
            }`}
          >
            Explore Gold
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
              scrolledPastHero
                ? "bg-[#fff8f5]/50 backdrop-blur-md border-[#9e3e00]/25 text-[#9e3e00] hover:bg-[#fff8f5]/80"
                : "bg-white/15 border-white/35 text-white hover:bg-white/25"
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden mx-margin mb-space-sm rounded-2xl bg-[#fff8f5]/90 backdrop-blur-xl border border-[#ffdbcc] p-space-md shadow-[0_12px_32px_rgba(158,62,0,0.16)] flex flex-col gap-space-xs"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              onClick={() => handleScrollTo(item.targetId)}
              className="w-full text-left font-label-lg text-label-lg uppercase tracking-[0.12em] text-[#7b2f00] hover:text-[#9e3e00] hover:bg-[#ffdbcc]/35 px-space-md py-space-sm rounded-xl transition-colors font-semibold"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}