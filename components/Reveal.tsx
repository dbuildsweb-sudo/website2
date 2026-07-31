"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * One IntersectionObserver shared by every Reveal on the page, rather than
 * one instance per element.
 */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
  }
  return observer;
}

type RevealProps = {
  as?: ElementType;
  className?: string;
  /** Stagger index, 0–4, matching the .d1–.d4 delay classes. */
  delay?: 0 | 1 | 2 | 3 | 4;
  /** Render already revealed — used above the fold. */
  immediate?: boolean;
  children?: ReactNode;
} & Record<string, unknown>;

export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  immediate = false,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || immediate) return;
    const io = getObserver();
    if (!io) {
      el.classList.add("in");
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, [immediate]);

  const classes = [
    "rv",
    immediate ? "in" : "",
    delay ? `d${delay}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
