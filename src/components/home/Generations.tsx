"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, SplitText, MOTION_OK } from "@/lib/gsap";
import { getMedia } from "@/lib/media";
import home from "../../../content/home.json";

/**
 * Scene 2. "Eleganza e stile per ogni occasione": the shop's own words next to
 * a single dress. The photograph is revealed top to bottom by a band of warm
 * light as it scrolls in; the opening sentence lights up word by word as you
 * read. (Until December 2026 a tailor's pattern was drawn over the photo: the
 * client asked to keep only the dress.)
 */
export function Generations() {
  const g = home.generations;
  const img = getMedia(g.image);
  const root = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const v = visual.current;
        if (!v) return;
        const photo = v.querySelector<HTMLElement>("[data-photo]");
        const scan = v.querySelector<HTMLElement>("[data-scan]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: v, start: "top 82%", end: "center 45%", scrub: 0.8 },
        });
        tl.fromTo(photo, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0)
          .fromTo(scan, { yPercent: -50, top: "0%", autoAlpha: 1 }, { top: "100%", duration: 1 }, 0)
          .to(scan, { autoAlpha: 0, duration: 0.15 }, 0.95);

        // Words light up as they are read.
        let split: SplitText | null = null;
        if (words.current) {
          split = SplitText.create(words.current, { type: "words", aria: "none" });
          gsap.fromTo(
            split.words,
            { opacity: 0.6 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: { trigger: words.current, start: "top 82%", end: "bottom 45%", scrub: true },
            },
          );
        }
        return () => split?.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="surface-light section relative overflow-hidden" aria-labelledby="gen-title">
      <div className="wrap grid grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-x-[var(--gutter)]">
        <div ref={visual} className="relative mx-auto w-full max-w-[34rem] md:col-span-5 md:self-start lg:col-span-5 lg:col-start-1" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
          <div data-photo className="absolute inset-0" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 40vw, 92vw" className="object-cover" placeholder="blur" blurDataURL={img.blur} />
          </div>
          <div data-scan className="pointer-events-none absolute inset-x-[-4%] h-24 opacity-0" aria-hidden="true" style={{ background: "radial-gradient(50% 50% at 50% 50%, rgb(255 236 214 / 0.9), transparent)" }} />
        </div>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <p className="t-label text-magenta-text">{g.eyebrow}</p>
          <h2 id="gen-title" className="t-display mt-5 text-char">
            Eleganza e stile <span className="italic">per ogni occasione</span>
          </h2>
          <p className="mt-8 font-display text-[clamp(1.35rem,1.05rem+1vw,1.95rem)] leading-[1.32] text-char">
            <span className="sr-only">{g.lead}</span>
            <span ref={words} aria-hidden="true" className="block">
              {g.lead}
            </span>
          </p>
          <div className="mt-8 space-y-4 text-char-dim">
            {g.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="measure">
                {p}
              </p>
            ))}
          </div>
          <p className="mt-8 border-l border-magenta-text pl-5 font-display text-[clamp(1.25rem,1.05rem+0.7vw,1.65rem)] italic leading-snug text-char">{g.closing}</p>
        </div>
      </div>
    </section>
  );
}
