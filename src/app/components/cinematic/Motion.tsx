import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Counts every number in `value` up from zero the first time it is seen
 * ("122 → 268", "+46%"). The final text is what ships in the HTML, and what
 * screen readers get, so nothing depends on the animation.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const still = useReducedMotion();
  const [t, setT] = useState(1);
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, 1, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setT });
    return () => run.stop();
  }, [seen, still]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">{t === 1 ? value : value.replace(/\d+/g, (n) => String(Math.round(Number(n) * t)))}</span>
    </span>
  );
}

/** Moves its content slightly against the scroll, so it reads as floating. */
export function Float({ children, by = 46, className = "" }: { children: ReactNode; by?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [by, -by]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: still ? 0 : y }}>{children}</motion.div>
    </div>
  );
}

/** A slow band of large type, the text sibling of the old logo wall. */
export function TextMarquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="list-none m-0 p-0 flex shrink-0" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap text-white/85" style={{ fontFamily: "'Playfair Display', 'Playfair Fallback', serif", fontSize: "clamp(1.35rem, 2.6vw, 2.1rem)" }}>
          <span className="px-6 lg:px-10">{t}</span>
          <span className="block w-1.5 h-1.5 rotate-45 bg-blue-500" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ks-marquee-view border-y border-white/10 bg-[#0c1525] py-7 lg:py-9">
      <div className="ks-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
