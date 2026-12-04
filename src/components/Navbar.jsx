// Reusable Main Navbar component with 160-180ms hover-intent delays, click toggle & full keyboard accessibility.
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NAV_CATEGORIES } from "../data/navigation";
import MegaMenu from "./MegaMenu";
import "./Navigation.css";

export default function Navbar() {
  const [activeMegaId, setActiveMegaId] = useState(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const wrapperRef = useRef(null);
  const triggerRefs = useRef({});

  const clearTimers = () => {
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  };

  const openMegaImmediate = (id) => {
    clearTimers();
    setActiveMegaId(id);
  };

  // Hover delay (~165ms) prevents diagonal pointer movement from flickering adjacent categories
  const scheduleOpenMega = (id) => {
    clearTimers();
    if (activeMegaId === id) return;
    openTimerRef.current = setTimeout(() => {
      setActiveMegaId(id);
    }, 165);
  };

  const scheduleCloseMega = () => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaId(null);
    }, 185);
  };

  const closeMegaNow = (returnFocus = false) => {
    const prevId = activeMegaId;
    clearTimers();
    setActiveMegaId(null);
    if (returnFocus && prevId && triggerRefs.current[prevId]) {
      triggerRefs.current[prevId].focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && activeMegaId) {
        e.preventDefault();
        clearTimeout(openTimerRef.current);
        clearTimeout(closeTimerRef.current);
        setActiveMegaId(null);
        triggerRefs.current[activeMegaId]?.focus();
      }
    };

    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        clearTimers();
        setActiveMegaId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      clearTimers();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [activeMegaId]);

  // Clicking toggles the MegaMenu open/closed so click users and touch devices can always open dropdowns
  const handleTriggerClick = (catId) => {
    clearTimers();
    setActiveMegaId((prev) => (prev === catId ? null : catId));
  };

  const handleBlur = (e) => {
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) {
      clearTimers();
      setActiveMegaId(null);
    }
  };

  return (
    <div ref={wrapperRef} onMouseLeave={scheduleCloseMega} onBlur={handleBlur}>
      <nav className="zw-cat-nav-bar" aria-label="Product Categories">
        {NAV_CATEGORIES.map((cat, idx) => {
          const isActive = activeMegaId === cat.id;
          return (
            <button
              key={cat.id}
              ref={(el) => {
                triggerRefs.current[cat.id] = el;
              }}
              type="button"
              aria-expanded={isActive}
              aria-haspopup="true"
              aria-controls={`zw-mega-${cat.id}`}
              onClick={() => handleTriggerClick(cat.id)}
              onMouseEnter={() => scheduleOpenMega(cat.id)}
              onFocus={() => openMegaImmediate(cat.id)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  openMegaImmediate(cat.id);
                  requestAnimationFrame(() => {
                    const firstLink = document.querySelector(
                      `#zw-mega-${cat.id} a, #zw-mega-${cat.id} button`
                    );
                    firstLink?.focus();
                  });
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  const nextCat = NAV_CATEGORIES[(idx + 1) % NAV_CATEGORIES.length];
                  triggerRefs.current[nextCat.id]?.focus();
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  const prevCat =
                    NAV_CATEGORIES[(idx - 1 + NAV_CATEGORIES.length) % NAV_CATEGORIES.length];
                  triggerRefs.current[prevCat.id]?.focus();
                }
              }}
              className={`zw-nav-trigger ${isActive ? "is-active" : ""}`}
            >
              <span>{cat.label}</span>
              <span className="zw-nav-chevron" aria-hidden="true">
                <ChevronDown
                  size={11}
                  strokeWidth={1.8}
                  style={{
                    transform: isActive ? "rotate(180deg)" : "none",
                    transition: "transform 0.25s ease",
                  }}
                />
              </span>
            </button>
          );
        })}
      </nav>

      {/* Reusable Full-Width Mega Menu Panels */}
      {NAV_CATEGORIES.map((cat) => (
        <MegaMenu
          key={cat.id}
          item={cat}
          isOpen={activeMegaId === cat.id}
          onEnter={() => openMegaImmediate(cat.id)}
          onLeave={scheduleCloseMega}
          onClose={() => closeMegaNow(false)}
        />
      ))}
    </div>
  );
}
