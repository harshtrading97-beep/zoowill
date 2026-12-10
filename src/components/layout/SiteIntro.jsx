import { useLayoutEffect, useState } from "react";
import "./SiteIntro.css";

const SESSION_KEY = "zoowill.welcome-seen";
const DURATION = 1200;

function shouldShowIntro() {
  const { pathname, hash } = window.location;
  if ((pathname !== "/" && pathname !== "/index.html") || hash) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  try {
    return !window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return true;
  }
}

export default function SiteIntro() {
  const [visible, setVisible] = useState(shouldShowIntro);

  useLayoutEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // The welcome still works when session storage is unavailable.
    }

    const dismiss = () => setVisible(false);
    const timer = window.setTimeout(dismiss, DURATION);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionPreference.addEventListener?.("change", dismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });

    return () => {
      window.clearTimeout(timer);
      motionPreference.removeEventListener?.("change", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="zw-site-intro"
      style={{ "--intro-duration": `${DURATION}ms` }}
      aria-hidden="true"
      onPointerDown={() => setVisible(false)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="zw-site-intro__stage">
        <div className="zw-site-intro__gallop"><span className="zw-site-intro__horse" /></div>
      </div>
      <span className="zw-site-intro__wordmark">Zoowell</span>
    </div>
  );
}
