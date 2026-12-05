import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global smooth scrolling configuration.
 * Toggle `enabled: false` to disable Lenis site-wide and fall back to instant native scroll.
 */
export const SMOOTH_SCROLL_CONFIG = {
  enabled: true,
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical",
  gestureOrientation: "vertical",
  smoothWheel: true,
  wheelMultiplier: 1,
  syncTouch: false,
  stopInertiaOnNavigate: true,
};

let lenisInstance = null;
let tickerCallback = null;
const activeScrollLocks = new Set();

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isSmoothScrollEnabled() {
  return Boolean(SMOOTH_SCROLL_CONFIG.enabled) && !prefersReducedMotion();
}

export function getLenisInstance() {
  return lenisInstance;
}

/**
 * Compute negative vertical offset equal to the sticky header height + comfortable breathing gap (16-24px),
 * so anchored sections and catalogue headings sit directly below the sticky header.
 */
export function getHeaderOffset() {
  if (typeof window === "undefined" || typeof document === "undefined") return 0;
  const header = document.querySelector(".zw-site-header");
  if (header) {
    const height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) return -(height + 16);
  }
  return window.innerWidth >= 1024 ? -156 : -116;
}

export function refreshSmoothScroll() {
  if (typeof window === "undefined") return;
  if (lenisInstance) {
    lenisInstance.resize();
  }
  ScrollTrigger.refresh();
}

function syncScrollLockState() {
  if (!lenisInstance) return;
  if (activeScrollLocks.size > 0) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function acquireScrollLock(lockId = "default") {
  activeScrollLocks.add(lockId);
  syncScrollLockState();
}

export function releaseScrollLock(lockId = "default") {
  activeScrollLocks.delete(lockId);
  syncScrollLockState();
}

/**
 * Scroll smoothly (via Lenis when active, or native scrollTo fallback when disabled / reduced motion).
 * Resolves element targets to an exact numeric pixel Y so Lenis does NOT double-subtract CSS scroll-margin-top.
 */
export function smoothScrollTo(target, options = {}) {
  if (typeof window === "undefined") return;

  const {
    offset,
    immediate = false,
    duration,
    easing,
    force = true,
  } = options;

  const resolvedImmediate = Boolean(immediate) || !isSmoothScrollEnabled();

  let resolvedTarget = target;
  if (
    typeof target === "string" &&
    target !== "top" &&
    target !== "bottom" &&
    target !== "start" &&
    target !== "end"
  ) {
    const el = document.querySelector(target);
    if (!el) return;
    resolvedTarget = el;
  }

  const resolvedOffset =
    offset !== undefined
      ? offset
      : typeof resolvedTarget === "number" || resolvedTarget === "top" || resolvedTarget === "start"
        ? 0
        : getHeaderOffset();

  let targetTop = 0;
  if (typeof resolvedTarget === "number") {
    targetTop = Math.max(0, resolvedTarget + resolvedOffset);
  } else if (resolvedTarget === "top" || resolvedTarget === "start") {
    targetTop = 0;
  } else if (resolvedTarget === "bottom" || resolvedTarget === "end") {
    targetTop = document.documentElement.scrollHeight;
  } else if (resolvedTarget && typeof resolvedTarget.getBoundingClientRect === "function") {
    const currentY = lenisInstance ? lenisInstance.scroll : window.scrollY;
    targetTop = Math.max(
      0,
      Math.round(currentY + resolvedTarget.getBoundingClientRect().top + resolvedOffset)
    );
  }

  if (lenisInstance && isSmoothScrollEnabled()) {
    lenisInstance.resize();
    lenisInstance.scrollTo(targetTop, {
      immediate: resolvedImmediate,
      duration,
      easing,
      force,
    });
    return;
  }

  window.scrollTo({
    top: targetTop,
    behavior: "auto",
  });
}

function teardownEngine() {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("lenis", "lenis-smooth", "lenis-stopped");
  }
}

function createEngine() {
  teardownEngine();
  if (typeof window === "undefined" || !isSmoothScrollEnabled()) {
    return null;
  }

  const lenis = new Lenis({
    duration: SMOOTH_SCROLL_CONFIG.duration,
    easing: SMOOTH_SCROLL_CONFIG.easing,
    orientation: SMOOTH_SCROLL_CONFIG.orientation,
    gestureOrientation: SMOOTH_SCROLL_CONFIG.gestureOrientation,
    smoothWheel: SMOOTH_SCROLL_CONFIG.smoothWheel,
    wheelMultiplier: SMOOTH_SCROLL_CONFIG.wheelMultiplier,
    syncTouch: SMOOTH_SCROLL_CONFIG.syncTouch,
    stopInertiaOnNavigate: SMOOTH_SCROLL_CONFIG.stopInertiaOnNavigate,
    autoRaf: false,
    prevent: (node) => {
      if (!node || typeof node.closest !== "function") return false;
      return Boolean(node.closest("[data-lenis-prevent], .zw-mega-panel"));
    },
  });

  lenisInstance = lenis;
  lenis.on("scroll", ScrollTrigger.update);

  tickerCallback = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  syncScrollLockState();
  ScrollTrigger.refresh();
  return lenis;
}

/**
 * Initialize a single site-wide Lenis + GSAP ScrollTrigger sync instance,
 * plain-hash anchor handling, keyboard focus reveal below the sticky header,
 * and dynamic prefers-reduced-motion support. Returns a cleanup function for HMR/unmount.
 */
export function initSmoothScroll() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  createEngine();

  const mediaQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  const handleMotionChange = () => {
    if (isSmoothScrollEnabled()) {
      createEngine();
    } else {
      teardownEngine();
    }
  };

  if (mediaQuery) {
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMotionChange);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(handleMotionChange);
    }
  }

  const handleAnchorClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#product=") || href.startsWith("#featured?")) return;

    if (href === "#") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.pushState(null, "", window.location.pathname + window.location.search);
      }
      smoothScrollTo(0);
      return;
    }

    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();
    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }
    smoothScrollTo(targetEl);
  };

  const handleKeyboardFocus = (e) => {
    if (!(e.target instanceof Element)) return;
    let isFocusVisible = false;
    try {
      isFocusVisible = e.target.matches(":focus-visible");
    } catch {
      return;
    }
    if (!isFocusVisible) return;
    if (e.target.closest(".zw-site-header, [data-lenis-prevent], .zw-mega-panel")) return;

    const header = document.querySelector(".zw-site-header");
    if (!header) return;
    const headerBottom = header.getBoundingClientRect().bottom;
    const rect = e.target.getBoundingClientRect();

    if (rect.top >= 0 && rect.top < headerBottom + 8) {
      const currentY = lenisInstance ? lenisInstance.scroll : window.scrollY;
      smoothScrollTo(Math.max(0, currentY - (headerBottom + 16 - rect.top)), {
        duration: 0.45,
      });
    }
  };

  document.addEventListener("click", handleAnchorClick);
  document.addEventListener("focusin", handleKeyboardFocus);

  return () => {
    document.removeEventListener("click", handleAnchorClick);
    document.removeEventListener("focusin", handleKeyboardFocus);
    if (mediaQuery) {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMotionChange);
      } else if (typeof mediaQuery.removeListener === "function") {
        mediaQuery.removeListener(handleMotionChange);
      }
    }
    teardownEngine();
  };
}
