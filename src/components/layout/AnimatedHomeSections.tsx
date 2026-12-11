"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock3, ShieldCheck, Sparkles } from "lucide-react";

const categories = [
  ["01", "The long way round", "SUV"],
  ["02", "Arrive differently", "Luxury"],
  ["03", "Made for the miles", "Sedan"],
  ["04", "The everyday, elevated", "Hatchback"],
] as const;

const features = [
  { Icon: ShieldCheck, label: "01 / CAREFULLY CARED FOR", title: "Ready, every time.", copy: "Every vehicle is inspected, detailed, and prepared before it reaches you." },
  { Icon: Clock3, label: "02 / THERE WHEN YOU NEED US", title: "People, not processes.", copy: "A real team, available around the clock to make the details feel easy." },
  { Icon: Sparkles, label: "03 / THE DETAILS MATTER", title: "More than the keys.", copy: "Thoughtful handover, transparent pricing, and a car that feels just right." },
];

export function AnimatedHomeSections({ processImage }: { processImage: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const visibleRef = useRef<Set<string>>(new Set());
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [visible, setVisible] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const nodes = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-motion]") ?? []);
    const initial = new Set<string>();
    const pending: HTMLElement[] = [];
    const cutoff = window.innerHeight * 0.8;

    nodes.forEach((node) => {
      const box = node.getBoundingClientRect();
      const id = node.dataset.motion;
      if (!id) return;
      if (box.top < cutoff) initial.add(id);
      else pending.push(node);
    });

    visibleRef.current = initial;
    setVisible(initial);
    if (pending.length === 0) return;

    const markVisible = (ids: string[]) => {
      const newIds = ids.filter((id) => !visibleRef.current.has(id));
      if (newIds.length === 0) return;
      const next = new Set(visibleRef.current);
      newIds.forEach((id) => next.add(id));
      visibleRef.current = next;
      setVisible(next);
    };

    const observer = new IntersectionObserver((entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      if (entering.length === 0) return;
      const ids = entering.map((entry) => (entry.target as HTMLElement).dataset.motion).filter((id): id is string => Boolean(id));
      markVisible(ids);
      entering.forEach((entry) => observer.unobserve(entry.target));
    }, { threshold: 0.01, rootMargin: "0px 0px -20% 0px" });

    pending.forEach((node) => observer.observe(node));
    setMotionEnabled(true);

    // Fail open if the browser accepts the observer but never delivers callbacks.
    const fallbackTimer = window.setTimeout(() => {
      markVisible(pending.map((node) => node.dataset.motion).filter((id): id is string => Boolean(id)));
    }, 2400);

    // Catch rows skipped between observer frames during a fast scroll.
    let frame = 0;
    const revealPassedRows = () => {
      frame = 0;
      const passed = pending
        .filter((node) => !visibleRef.current.has(node.dataset.motion || "") && node.getBoundingClientRect().top < window.innerHeight * 0.8)
        .map((node) => node.dataset.motion)
        .filter((id): id is string => Boolean(id));
      markVisible(passed);
    };
    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(revealPassedRows);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(fallbackTimer);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  const reveal = (id: string, delay = 0, kind = "rise", extraClass = "") => ({
    "data-motion": id,
    className: `motion-item motion-${kind}${visible.has(id) ? " is-visible" : ""}${extraClass ? ` ${extraClass}` : ""}`,
    style: { "--motion-delay": `${delay}ms` } as CSSProperties,
  });

  return <div ref={root} className={`animated-home-sections${motionEnabled ? " motion-armed" : ""}`}>
    <section className="categories">
      <div className="category-copy">
        <p {...reveal("occasion-label", 0, "rise", "eyebrow light-text")}>A CAR FOR EVERY KIND OF AWAY</p>
        <h2><span {...reveal("occasion-heading-a", 70, "rise", "motion-heading-line")}>What’s the</span><br/><em><span {...reveal("occasion-heading-b", 180, "mask", "motion-heading-line")}>occasion?</span></em></h2>
        <p {...reveal("occasion-copy", 260, "rise", "motion-copy")}>From a quiet city arrival to a long road out of town, choose the drive that feels like yours.</p>
      </div>
      <div className="category-list">{categories.map(([number, title, category], index) => <Link href={`/fleet?category=${category}`} key={number}>
        <span {...reveal(`category-${number}-number`, index * 100, "rise", "category-number")}>{number}</span>
        <b {...reveal(`category-${number}-title`, 80 + index * 100, "mask", "category-title")}>{title}</b>
        <span {...reveal(`category-${number}-arrow`, 140 + index * 100, "rise", "category-arrow")}><ArrowUpRight size={18}/></span>
      </Link>)}</div>
    </section>

    <section className="section values">
      <div className="values-heading">
        <p {...reveal("features-label", 0, "rise", "eyebrow")}>THE DRIVEVAULT DIFFERENCE</p>
        <h2><span {...reveal("features-heading-a", 90, "rise", "motion-heading-line")}>Thoughtful from</span><br/><em><span {...reveal("features-heading-b", 200, "mask", "motion-heading-line")}>the first mile.</span></em></h2>
      </div>
      <div className="value-grid">{features.map(({ Icon, label, title, copy }, index) => <article key={label}>
        <span {...reveal(`feature-${index}-icon`, index * 120, "scale", "motion-icon")}><Icon aria-hidden="true"/></span>
        <span {...reveal(`feature-${index}-label`, 70 + index * 120, "rise", "value-label")}>{label}</span>
        <h3><span {...reveal(`feature-${index}-title`, 150 + index * 120, "mask", "motion-feature-title")}>{title}</span></h3>
        <p><span {...reveal(`feature-${index}-copy`, 230 + index * 120, "rise", "motion-copy")}>{copy}</span></p>
      </article>)}</div>
    </section>

    <section className="process">
      {processImage}
      <div className="process-content">
        <p {...reveal("process-label", 0, "rise", "eyebrow light-text")}>SIMPLE, BY DESIGN</p>
        <h2><span {...reveal("process-word-1", 0, "rise", "motion-word")}>Three</span>{" "}<span {...reveal("process-word-2", 120, "rise", "motion-word")}>steps</span><br/><span {...reveal("process-word-3", 240, "rise", "motion-word")}>to</span>{" "}<em><span {...reveal("process-word-4", 360, "rise", "motion-word")}>somewhere.</span></em></h2>
        <ol>
          {[
            ["01", "Choose your car", "Find a vehicle that fits the journey."],
            ["02", "Tell us when", "Pick your dates and a convenient location."],
            ["03", "Take the keys", "We’ll have everything ready for you."],
          ].map(([number, title, copy], index) => <li key={number}>
            <span {...reveal(`step-${number}-number`, 80 + index * 150, "rise", "process-number")}>{number}</span>
            <div>
              <b><span {...reveal(`step-${number}-title`, 140 + index * 150, "rise", "process-step-title")}>{title}</span></b>
              <p><span {...reveal(`step-${number}-copy`, 220 + index * 150, "rise", "motion-copy")}>{copy}</span></p>
            </div>
            <span {...reveal(`step-${number}-check`, 290 + index * 150, "scale", "process-check")}><Check size={16}/></span>
          </li>)}
        </ol>
        <Link {...reveal("process-cta", 520, "rise", "text-link light-link process-cta")} href="/fleet">Start exploring <ArrowRight size={16}/></Link>
      </div>
    </section>
  </div>;
}
