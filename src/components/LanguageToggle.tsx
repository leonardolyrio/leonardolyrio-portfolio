import { useLanguage, type Language } from "../i18n-context";

const OPTIONS: { value: Language; label: string }[] = [
  { value: "pt", label: "PT" },
  { value: "en", label: "EN" },
];

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="fixed top-5 right-4 sm:right-6 z-20 flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white/90 p-1 shadow-sm backdrop-blur-sm"
      role="group"
      aria-label={t.language.label}
    >
      {OPTIONS.map((option) => {
        const active = language === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLanguage(option.value)}
            aria-pressed={active}
            aria-label={option.value === "pt" ? t.language.pt : t.language.en}
            className={`min-w-9 rounded-full px-2 py-1 text-xs font-semibold transition-colors duration-200 ${
              active
                ? "bg-zinc-950 text-white"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageToggle;
