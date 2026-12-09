import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage, type Language } from "../i18n-context";

const OPTIONS: { value: Language; short: string }[] = [
  { value: "pt", short: "PT" },
  { value: "en", short: "EN" },
];

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 80;
      setIsScrolled(scrolled);
      if (scrolled && window.innerWidth < 640) setIsOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`fixed top-[24px] right-4 z-20 transition-all duration-300 max-[380px]:top-[96px] sm:right-6 ${
        isScrolled
          ? "max-sm:pointer-events-none max-sm:-translate-y-2 max-sm:opacity-0"
          : ""
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={t.language.label}
        className="flex h-9 cursor-pointer items-center gap-1 rounded-full border border-zinc-200/80 bg-white/90 px-3 text-xs font-semibold text-zinc-800 shadow-sm backdrop-blur-sm transition-colors hover:text-zinc-950"
      >
        {language.toUpperCase()}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label={t.language.label}
          className="absolute top-11 right-0 w-32 overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-1 shadow-lg"
        >
          {OPTIONS.map((option) => {
            const active = language === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLanguage(option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? "bg-zinc-950 font-semibold text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                <span>{option.value === "pt" ? t.language.pt : t.language.en}</span>
                <span className="text-xs">{option.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LanguageToggle;
