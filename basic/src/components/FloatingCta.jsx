import { useEffect, useState } from "react";

export function FloatingCta({
  label,
  href = "#contact",
  phone,
  breakpoint = 768
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const media = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const updateVisibility = () => setIsVisible(media.matches);

    updateVisibility();

    if (media.addEventListener) {
      media.addEventListener("change", updateVisibility);
    } else {
      media.addListener(updateVisibility);
    }

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", updateVisibility);
      } else {
        media.removeListener(updateVisibility);
      }
    };
  }, [breakpoint]);

  const handleClick = (event) => {
    event.preventDefault();

    if (!href) return;

    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.location.hash = href;
      }
      return;
    }

    window.location.href = href;
  };

  if (!isVisible) return null;

  const ariaLabel = phone ? `${label} (${phone})` : label;

  return (
    <div className="floating-cta">
      <div className="floating-cta__inner">
        <button
          className="floating-cta__button"
          type="button"
          onClick={handleClick}
          aria-label={ariaLabel}
        >
          {label}
        </button>
      </div>
    </div>
  );
}
