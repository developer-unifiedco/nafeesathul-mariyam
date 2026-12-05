"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { houseHero } from "@/data/fragrances";
import styles from "./house-hero.module.css";

const pinQuery =
  "(prefers-reduced-motion: no-preference) and (min-height: 540px)";
const { scenes } = houseHero;

export function HouseHero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [ambient, setAmbient] = useState(true);
  const current = scenes[index]?.fragrance;

  useEffect(() => {
    const section = track.current;
    const frame = stage.current;
    if (!section || !frame || scenes.length < 2) return;
    const media = window.matchMedia(pinQuery);
    let raf = 0;
    let previousProgress = -1;
    function update() {
      raf = 0;
      if (!section || !frame) return;
      const rect = section.getBoundingClientRect();
      frame.dataset.onscreen = String(
        rect.bottom > 0 && rect.top < window.innerHeight,
      );
      if (!media.matches) {
        if (frame.dataset.scrubbing) {
          delete frame.dataset.scrubbing;
          frame.style.removeProperty("--tour-progress");
          previousProgress = -1;
        }
        return;
      }
      const travel = rect.height - frame.offsetHeight;
      if (travel <= 0) return;
      const progress = Math.max(
        0,
        Math.min(scenes.length, (-rect.top * scenes.length) / travel),
      );
      frame.style.setProperty(
        "--header-space",
        Math.max(0, rect.top) + "px",
      );
      if (progress === previousProgress) return;
      previousProgress = progress;
      frame.dataset.scrubbing = "true";
      frame.style.setProperty(
        "--tour-progress",
        String(progress / scenes.length),
      );
      setIndex(Math.min(scenes.length - 1, Math.floor(progress)));
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    update();
    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    resize.observe(frame);
    window.addEventListener("scroll", schedule, { passive: true });
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);

  function step(next: number) {
    const section = track.current;
    const frame = stage.current;
    if (!section || !frame) return;
    if (window.matchMedia(pinQuery).matches) {
      const rect = section.getBoundingClientRect();
      const distance = (rect.height - frame.offsetHeight) / scenes.length;
      const top =
        window.scrollY + rect.top + (next === 0 ? 0 : next + 0.15) * distance;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    setIndex(next);
  }

  return (
    <section
      ref={track}
      className={styles.track}
      aria-labelledby="house-hero-title"
      data-sequence={scenes.length > 1}
      style={{ "--stops": scenes.length } as CSSProperties}
    >
      <div ref={stage} className={styles.stage} data-ambient={ambient}>
        <Image
          className={styles.backdrop}
          src={houseHero.backgroundImage}
          alt=""
          fill
          preload
          unoptimized
          sizes="100vw"
        />
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h1 id="house-hero-title">
              {houseHero.title}{" "}
              <span className="heading-accent">{houseHero.accent}</span>
            </h1>
            <p>{houseHero.introduction}</p>
            <a className="cta" href={houseHero.action.href}>
              {houseHero.action.label} <span aria-hidden="true">↗</span>
            </a>
          </div>
          {current && (
            <div className={styles.showcase}>
              <div className={styles.art} aria-hidden="true">
                {scenes.map(({ fragrance, bottleImage, noteImages }, i) => (
                  <div
                    key={fragrance.id}
                    className={styles.scene}
                    data-scent={fragrance.id}
                    data-active={i === index}
                  >
                    <div className={styles.bottle} data-bottle>
                      <Image
                        src={bottleImage}
                        alt=""
                        fill
                        preload={i === 0}
                        loading={i === 0 ? undefined : "eager"}
                        unoptimized
                        sizes="(max-width:720px) 45vw, 24vw"
                      />
                    </div>
                    {noteImages.map((src, n) => (
                      <div
                        key={src}
                        className={styles.note}
                        data-note={n}
                      >
                        <Image
                          src={src}
                          loading="eager"
                          alt=""
                          fill
                          unoptimized
                          sizes="(max-width:720px) 23vw, 13vw"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className={styles.caption}>
                <div aria-live="polite" aria-atomic="true">
                  <p className={styles.name}>{current.name}</p>
                  <p className={styles.notes}>{current.notes.join(" · ")}</p>
                </div>
                <div
                  className={styles.controls}
                  aria-label="Fragrance navigation"
                  role="group"
                >
                  <button
                    className={styles.ambient}
                    aria-label="Ambient movement"
                    aria-pressed={ambient}
                    title={
                      ambient
                        ? "Pause ambient movement"
                        : "Play ambient movement"
                    }
                    onClick={() => setAmbient(!ambient)}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      {ambient ? (
                        <path d="M6 4h2.8v12H6zm5.2 0H14v12h-2.8z" />
                      ) : (
                        <path d="m6 3 10 7-10 7z" />
                      )}
                    </svg>
                  </button>
                  {scenes.length > 1 && (
                    <>
                      <button
                        aria-label="Previous fragrance"
                        disabled={index === 0}
                        onClick={() => step(index - 1)}
                      >
                        ←
                      </button>
                      <span
                        aria-label={`Fragrance ${index + 1} of ${scenes.length}`}
                      >
                        {index + 1} / {scenes.length}
                      </span>
                      <button
                        aria-label="Next fragrance"
                        disabled={index === scenes.length - 1}
                        onClick={() => step(index + 1)}
                      >
                        →
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
