"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "cn";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  variant?: "rise" | "blur" | "scale" | "left" | "right";
};

const REVEAL_HIDDEN = {
  rise: { opacity: 0, y: 24 },
  blur: { opacity: 0, y: 16, filter: "blur(8px)" },
  scale: { opacity: 0, scale: 0.92 },
  left: { opacity: 0, x: -32 },
  right: { opacity: 0, x: 32 },
} as const;

const REVEAL_SHOWN = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
} as const;

/**
 * Scroll-reveal wrapper. Children are passed through from server
 * components, so all text stays in the SSR HTML (SEO-safe). Animation
 * is purely visual and disabled under prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  variant = "rise",
}: RevealProps) {
  const reduce = useReducedMotion();
  const hidden =
    variant === "rise" ? { opacity: 0, y } : REVEAL_HIDDEN[variant];
  return (
    <motion.div
      className={className}
      initial={reduce ? false : hidden}
      whileInView={REVEAL_SHOWN}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  blur = false,
}: {
  children: React.ReactNode;
  className?: string;
  blur?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: blur
          ? { opacity: 0, y: 22, filter: "blur(8px)" }
          : { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-64px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Gentle infinite bob for decorative chips. */
export function Bob({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Thin scroll-progress bar rendered inside the sticky header. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  const opacity = useTransform(scrollYProgress, (v) => (v > 0.002 ? 1 : 0));
  return (
    <motion.div
      aria-hidden
      className={cn("h-0.5 origin-left bg-primary", className)}
      style={{ scaleX, opacity }}
    />
  );
}

/**
 * Pointer-follow spotlight: sets --mx/--my on itself so the
 * .spotlight-glow overlay inside can track the cursor.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("group/spot relative", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
      <div
        aria-hidden
        className="spotlight-glow pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
    </div>
  );
}

/** Small pointer-parallax tilt; inactive for touch and reduced motion. */
export function Tilt({
  children,
  className,
  max = 5,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
      animate={{ rotateX: t.rx, rotateY: t.ry }}
      transition={{ type: "spring", stiffness: 160, damping: 18 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setT({ rx: -py * max, ry: px * max });
      }}
      onPointerLeave={() => setT({ rx: 0, ry: 0 })}
    >
      {children}
    </motion.div>
  );
}

/**
 * Count-up for the numeric part of a stat string like "~110 ns" or
 * "99.98%". SSR renders the final value; animation starts on first view.
 */
export function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [text, setText] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const m = value.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const [, prefix, numStr, suffix] = m;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setText(prefix + (target * eased).toFixed(decimals) + suffix);
      if (p < 1) raf = requestAnimationFrame(step);
      else setText(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

/** Copy-to-clipboard button for terminal command lines. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label="Copy command"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-zinc-400 transition-colors duration-200 hover:bg-white/10 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-primary"
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

/** Horizontal bar that grows to `pct`% when scrolled into view. */
export function BenchBar({ pct, className }: { pct: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-muted", className)}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-chart-4"
        initial={reduce ? false : { width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
      />
    </div>
  );
}

/** SVG beam that draws itself in, then keeps a flowing dash. */
export function BeamPath({
  d,
  className,
  delay = 0,
}: {
  d: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <g className={className}>
      <motion.path
        d={d}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-primary/25"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
      <motion.path
        d={d}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="6 8"
        vectorEffect="non-scaling-stroke"
        className="animate-beam stroke-primary/70"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4, delay: delay + 0.9 }}
      />
    </g>
  );
}

/** Animated presence wrapper for the mobile nav menu. */
export function MobileMenu({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          aria-label="Mobile"
          className="border-t border-border bg-background px-4 py-3 md:hidden"
          initial={reduce ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {children}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
