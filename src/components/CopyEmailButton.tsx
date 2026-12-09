import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "../data/profile";
import { useLanguage } from "../i18n-context";

interface CopyEmailButtonProps {
  variant?: "hero" | "contact";
  className?: string;
}

const WIDTH_TRANSITION = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
} as const;

function CopyEmailButton({
  variant = "hero",
  className = "",
}: CopyEmailButtonProps) {
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [widths, setWidths] = useState<{ label: number; email: number } | null>(
    null,
  );

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const emailRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      if (!labelRef.current || !emailRef.current) return;
      const label = Math.ceil(labelRef.current.getBoundingClientRect().width);
      const email = Math.ceil(emailRef.current.getBoundingClientRect().width);
      if (label > 0 && email > 0) {
        setWidths((prev) =>
          prev && prev.label === label && prev.email === email
            ? prev
            : { label, email },
        );
      }
    };

    measure();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    if (observer) {
      if (labelRef.current) observer.observe(labelRef.current);
      if (emailRef.current) observer.observe(emailRef.current);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  const handleCopy = async () => {
    try {
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const textArea = document.createElement("textarea");
        textArea.value = CONTACT_EMAIL;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textArea);

        if (!copied) {
          throw new Error("Falha ao copiar texto via execCommand.");
        }
      }

      setIsCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch (err) {
      console.error("Erro ao copiar texto: ", err);
    }
  };

  const buttonBaseClass =
    variant === "contact"
      ? "flex items-center gap-1 px-5 py-3 bg-zinc-950 rounded-xl shadow-sm cursor-pointer transition-colors duration-300 hover:bg-zinc-800 shrink-0 text-[14.5px] font-medium text-white"
      : "flex items-center gap-1 px-4 py-3 bg-black border border-transparent rounded-xl shadow-sm cursor-pointer transition-colors duration-300 hover:bg-zinc-800 shrink-0 text-[14px] sm:text-[15px] text-white";

  const iconClass = variant === "contact" ? "w-4.5 h-4.5" : "scale-80";
  const animatedWidth = widths
    ? isHovered
      ? widths.email
      : widths.label
    : "auto";

  return (
    <>
      <button
        type="button"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onClick={handleCopy}
        aria-label={
          isCopied
            ? t.contactButton.copied(CONTACT_EMAIL)
            : t.contactButton.copy(CONTACT_EMAIL)
        }
        className={`${buttonBaseClass} ${className}`.trim()}
      >
        <div
          className="relative w-5 h-5 flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <div
            className={`relative w-full h-full transition-all duration-300 flex items-center justify-center ${
              isCopied
                ? "opacity-0 scale-50 blur-md"
                : "opacity-100 scale-100 blur-0"
            }`}
          >
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                isHovered
                  ? "opacity-0 scale-50 blur-md"
                  : "opacity-100 scale-100 blur-0"
              }`}
            >
              <Mail className={iconClass} />
            </div>
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                isHovered
                  ? "opacity-100 scale-100 blur-0"
                  : "opacity-0 scale-50 blur-md"
              }`}
            >
              <Copy className={iconClass} />
            </div>
          </div>

          <div
            className={`absolute inset-0 transition-all duration-300 flex items-center justify-center ${
              isCopied
                ? "opacity-100 scale-100 blur-0"
                : "opacity-0 scale-50 blur-md"
            }`}
          >
            <Check className={iconClass} />
          </div>
        </div>

        <m.div
          className="relative flex items-center overflow-hidden"
          initial={false}
          animate={{ width: animatedWidth }}
          transition={WIDTH_TRANSITION}
        >
          <span
            ref={labelRef}
            className={`whitespace-nowrap transition-all duration-300 ${
              isHovered
                ? "opacity-0 blur-sm -translate-y-1 pointer-events-none"
                : "opacity-100 blur-0 translate-y-0"
            }`}
          >
            {t.contactButton.label}
          </span>

          <span
            ref={emailRef}
            aria-hidden={!isHovered}
            className={`absolute left-0 whitespace-nowrap transition-all duration-300 ${
              isHovered
                ? "opacity-100 blur-0 translate-y-0"
                : "opacity-0 blur-sm translate-y-1 pointer-events-none"
            }`}
          >
            {CONTACT_EMAIL}
          </span>
        </m.div>
      </button>

      <span className="sr-only" aria-live="polite">
        {isCopied
          ? t.contactButton.copied(CONTACT_EMAIL)
          : ""}
      </span>
    </>
  );
}

export default CopyEmailButton;
