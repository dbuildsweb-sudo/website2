"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { faqs } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const panels = useRef<Array<HTMLDivElement | null>>([]);

  // Keep the open panel's height correct when the text reflows.
  useEffect(() => {
    const onResize = () => {
      if (open === null) return;
      const el = panels.current[open];
      if (el) el.style.height = `${el.scrollHeight}px`;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    panels.current.forEach((el, idx) => {
      if (!el) return;
      el.style.height = idx === next ? `${el.scrollHeight}px` : "0px";
    });
    setOpen(next);
  };

  return (
    <section className="section section-line" id="faq">
      <div className="wrap">
        <div className="head center">
          <Reveal as="p" className="eyebrow center">
            Questions
          </Reveal>
          <Reveal as="h2" delay={1}>
            Before you book.
          </Reveal>
        </div>

        <Reveal className="faq" delay={1}>
          {faqs.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button
                className="faq-q"
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                onClick={() => toggle(i)}
              >
                <span>{f.q}</span>
                <span className="faq-ic" aria-hidden="true" />
              </button>
              <div
                className="faq-a"
                id={`faq-panel-${i}`}
                ref={(el) => {
                  panels.current[i] = el;
                }}
              >
                <div className="inner">
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
