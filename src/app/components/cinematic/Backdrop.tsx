import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import cityS from "../../assets/hero/city-800.avif";
import cityL from "../../assets/hero/city-1600.avif";
import citySw from "../../assets/hero/city-800.webp";
import cityLw from "../../assets/hero/city-1600.webp";
import { ResponsivePhoto } from "../dental/ResponsivePhoto";
import type { Photo } from "../dental/westparkMedia";

const CITY_SRCSET = `${cityS} 800w, ${cityL} 1600w`;

/** Gold light over a faint grid, behind content in a `relative overflow-hidden` section. It only drifts over the footage (`live`), to keep scrolling light. */
export function Ambient({ grid = true, live = false }: { grid?: boolean; live?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className={`ks-glow ks-glow-a ${live ? "ks-live" : ""}`} />
      <div className={`ks-glow ks-glow-b ${live ? "ks-live" : ""}`} />
      {grid && <div className="ks-grid absolute inset-0" />}
    </div>
  );
}

/**
 * The site's city footage. The still paints first; the video is added once the
 * page has loaded, and not at all for visitors who prefer reduced motion or
 * have data saver on.
 */
export function VideoBackdrop({ eager = false, align = "center" }: { eager?: boolean; align?: "center" | "left" }) {
  const video = useRef<HTMLVideoElement>(null);
  const [mount, setMount] = useState(false);
  const [shown, setShown] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const arm = () => {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setMount(true);
          io?.disconnect();
        }
      }, { rootMargin: "300px" });
      if (root.current) io.observe(root.current);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      io?.disconnect();
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
    setPaused(!v.paused ? false : true);
  };

  return (
    <>
      <div ref={root} className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <picture>
          <source type="image/avif" srcSet={CITY_SRCSET} sizes="100vw" />
          <img
            src={cityLw}
            srcSet={`${citySw} 800w, ${cityLw} 1600w`}
            sizes="100vw"
            alt=""
            width={1600}
            height={900}
            loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>
        {mount && (
          <video
            ref={video}
            className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-1000 ${shown ? "opacity-100" : "opacity-0"}`}
            style={{ filter: "contrast(1.06) saturate(1.12)" }}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            tabIndex={-1}
            onPlaying={() => setShown(true)}
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-[#0f172a]/30 mix-blend-multiply" />
        <div
          className="absolute inset-0"
          style={{
            background:
              align === "left"
                ? "linear-gradient(90deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.68) 48%, rgba(15,23,42,0.28) 100%)"
                : "radial-gradient(ellipse 85% 75% at 50% 46%, rgba(15,23,42,0.7) 0%, rgba(15,23,42,0.46) 52%, rgba(15,23,42,0.2) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/75 via-transparent to-[#0f172a]" />
        <Ambient live />
      </div>
      {mount && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute z-20 right-3 top-24 lg:right-6 lg:top-24 grid place-items-center w-11 h-11 rounded-full border border-white/25 bg-[#0f172a]/50 text-white/80 hover:text-white hover:border-blue-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 max-lg:hidden"
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}

/** Full-bleed client photography under a navy wash. */
export function PhotoBackdrop({ photo, eager = false, wash = "left" }: { photo: Photo; eager?: boolean; wash?: "left" | "even" }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <ResponsivePhoto photo={{ ...photo, alt: "" }} sizes="100vw" eager={eager} className="w-full h-full object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            wash === "left"
              ? "linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.86) 45%, rgba(15,23,42,0.6) 100%)"
              : "rgba(15,23,42,0.84)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/70 via-transparent to-[#0f172a]" />
      <Ambient grid={false} />
    </div>
  );
}
