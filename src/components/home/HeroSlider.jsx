import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from "lucide-react";
import { buildCatalogueHash, navigateToCatalogueFilter, WHATSAPP_ENQUIRY_URL } from "../../data/navigation";
import { hero1Img, hero2Img, hero3Img, hero4Img } from "../../data/productImages";
import { handleImageError } from "../../data/products";
import { useLanguage } from "../../locales/useLanguage";
import "./HeroSlider.css";

const SLIDES = [
  {
    num: "01",
    image: hero1Img,
    eyebrow: "brandHeritage.handcraftedSaddleryEquestrianGear",
    primaryCategory: "all",
    whatsappUrl: "https://wa.me/916394549702?text=Hello%20Zoowill%2C%20I%20have%20a%20bulk%20order%20enquiry.",
  },
  {
    num: "02",
    image: hero2Img,
    eyebrow: "heroSlider.slide.eyebrow.02",
    primaryCategory: "rider",
    secondaryCategory: "saddles",
  },
  {
    num: "03",
    image: hero3Img,
    eyebrow: "heroSlider.slide.eyebrow.03",
    primaryCategory: "grooming",
    secondaryCategory: "all",
  },
  {
    num: "04",
    image: hero4Img,
    eyebrow: "heroSlider.slide.eyebrow.04",
    primaryCategory: "all",
    whatsappUrl: WHATSAPP_ENQUIRY_URL,
  },
];

const INTERVAL = 6500;

function HeroAction({ categoryId, whatsappUrl, primary = false, children }) {
  const href = whatsappUrl ?? `/${buildCatalogueHash({ categoryId })}`;
  const Arrow = whatsappUrl ? ArrowUpRight : ArrowRight;

  function openCategory(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateToCatalogueFilter({ categoryId });
  }

  return (
    <a
      href={href}
      target={whatsappUrl ? "_blank" : undefined}
      rel={whatsappUrl ? "noopener noreferrer" : undefined}
      onClick={categoryId ? openCategory : undefined}
      className={`zw-hero-action${primary ? " zw-hero-action--primary" : ""}`}
    >
      {whatsappUrl && <MessageCircle size={16} aria-hidden="true" />}
      <span>{children}</span>
      <Arrow className="zw-hero-action-arrow" size={17} aria-hidden="true" />
    </a>
  );
}

export default function HeroSlider() {
  const { t } = useLanguage();
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: 0 });
  const [pointerPause, setPointerPause] = useState(false);
  const [focusPause, setFocusPause] = useState(false);
  const [userPause, setUserPause] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [inView, setInView] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const frameRef = useRef(null);
  const touchStartX = useRef(null);
  const paused = pointerPause || focusPause || userPause || !inView;
  const nextIndex = (current + 1) % SLIDES.length;
  const slide = SLIDES[current];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setSlide({ current: nextIndex, previous: current }), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [current, nextIndex, paused]);

  function goTo(index) {
    if (index !== current) setSlide({ current: index, previous: current });
  }

  function goBack() {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }

  function finishTouch() {
    touchStartX.current = null;
    setPointerPause(false);
  }

  return (
    <section className="zw-hero-wrapper" aria-label={t("heroSlider.featuredCollections")}>
      <div
        className="zw-hero-frame"
        style={{ "--hero-duration": `${INTERVAL}ms` }}
        ref={frameRef}
        onFocus={() => setFocusPause(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocusPause(false);
        }}
        onMouseEnter={() => setPointerPause(true)}
        onMouseLeave={() => setPointerPause(false)}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
          setPointerPause(true);
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current !== null) {
            const delta = touchStartX.current - event.changedTouches[0].clientX;
            if (delta > 45) goTo(nextIndex);
            if (delta < -45) goBack();
          }
          finishTouch();
        }}
        onTouchCancel={finishTouch}
      >
        {SLIDES.map(({ num, image }, index) => {
          const showImage = index === current || index === previous || (heroReady && !userPause && index === nextIndex);
          return (
            <div key={num} className="zw-hero-image" data-current={index === current || undefined} aria-hidden="true">
              {showImage && (
                <img
                  src={image}
                  alt=""
                  decoding="async"
                  fetchPriority={index === current ? "high" : "low"}
                  onLoad={() => setHeroReady(true)}
                  onError={handleImageError}
                />
              )}
            </div>
          );
        })}
        <div className="zw-hero-scrim" />

        <div className="zw-hero-body">
          <div className="zw-hero-copy" data-intro={current === 0 || undefined} key={slide.num}>
            <p className="zw-hero-eyebrow">{t(slide.eyebrow)}</p>
            <h1>{t(`heroSlider.slide.headline.${slide.num}`)}</h1>
            <p className="zw-hero-description">{t(`heroSlider.slide.sub.${slide.num}`)}</p>
          </div>
          <div className="zw-hero-actions">
            <HeroAction categoryId={slide.primaryCategory} primary>
              {t(`heroSlider.slide.cta1.${slide.num}`)}
            </HeroAction>
            <HeroAction categoryId={slide.secondaryCategory} whatsappUrl={slide.whatsappUrl}>
              {t(`heroSlider.slide.cta2.${slide.num}`)}
            </HeroAction>
          </div>
        </div>

        <div className="zw-hero-controls" role="group" aria-label={t("heroSlider.featuredCollections")}>
          <button type="button" className="zw-hero-step" onClick={goBack} aria-label={t("heroSlider.previousSlide")}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className="zw-hero-dots">
            {SLIDES.map(({ num }, index) => (
              <button
                key={num}
                type="button"
                onClick={() => goTo(index)}
                aria-label={t("heroSlider.goToSlide", { number: index + 1 })}
                aria-current={index === current ? "true" : undefined}
              >
                <span className="zw-hero-dot" aria-hidden="true">
                  {index === current && !paused && <span className="zw-hero-progress" />}
                </span>
              </button>
            ))}
          </div>
          <button type="button" className="zw-hero-step" onClick={() => goTo(nextIndex)} aria-label={t("heroSlider.nextSlide")}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="zw-hero-playback"
            onClick={() => setUserPause((value) => !value)}
            aria-label={userPause ? t("heroSlider.playSlideshow") : t("heroSlider.pauseSlideshow")}
          >
            {userPause ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
