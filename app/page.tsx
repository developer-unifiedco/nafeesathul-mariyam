"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FragranceEdit, Photo, ProductCard } from "./fragrance-edits";
import {
  campaign,
  spotlight,
  edits,
  bestsellers,
  newArrivals,
  fragrances,
  type Fragrance,
} from "@/data/fragrances";

const shelves = {
  "New in": newArrivals,
  Bestsellers: bestsellers,
  "All fragrances": fragrances,
};
type Shelf = keyof typeof shelves;
type Panel = "bag" | "search" | "menu" | Shelf | Fragrance | null;
type IconName = "search" | "bag" | "arrow" | "down" | "menu" | "close";
function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8.5h14l1 12H4l1-12Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
    down: <path d="M12 3v17m-5-5 5 5 5-5" />,
    menu: <path d="M3 8h18M3 16h18" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const sections = [
  ["Shop fragrances", "#categories"],
  ["Scent families", "#families"],
  ["By occasion", "#occasions"],
] as const;
const categoryTiles: {
  label: string;
  image: string;
  href?: string;
  shelf?: Shelf;
}[] = [
  { label: "New in", image: "saffron", shelf: "New in" },
  { label: "Bestsellers", image: "royale", shelf: "Bestsellers" },
  { label: "For him", image: "him-editorial", href: "#for-him" },
  { label: "For her", image: "her-editorial", href: "#for-her" },
  { label: "By occasion", image: "date-editorial", href: "#occasions" },
  { label: "All fragrances", image: "neroli", shelf: "All fragrances" },
];
export default function Home() {
  const [panel, setPanel] = useState<Panel>(null);

  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<Record<string, number>>({});
  const dialog = useRef<HTMLDialogElement>(null);

  const hero = useRef<HTMLElement>(null);
  const count = Object.values(bag).reduce((sum, n) => sum + n, 0);
  const selected = typeof panel === "object" ? panel : null;
  const shelf =
    typeof panel === "string" && Object.hasOwn(shelves, panel)
      ? (panel as Shelf)
      : null;
  const results = fragrances.filter((p) =>
    [p.name, p.family, ...p.notes]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !motion.matches) {
            entry.target.animate(
              [
                {
                  opacity: 0.25,
                  transform: "translateY(32px)",
                  filter: "blur(5px)",
                },
                { opacity: 1, transform: "none", filter: "blur(0)" },
              ],
              { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" },
            );
          }
          if (entry.isIntersecting) observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    let frame = 0;
    const move = () => {
      if (frame || motion.matches) return;
      frame = requestAnimationFrame(() => {
        hero.current?.style.setProperty(
          "--drift",
          Math.min(window.scrollY * 0.12, 85) + "px",
        );
        frame = 0;
      });
    };
    window.addEventListener("scroll", move, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", move);

      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (panel && el && !el.open) el.showModal();
    if (!panel && el?.open) el.close();
    if (panel && el) {
      el.scrollTop = 0;
      if (panel === "search")
        el.querySelector("input")?.focus({ preventScroll: true });
      else
        el.querySelector<HTMLButtonElement>(".close")?.focus({
          preventScroll: true,
        });
    }
    document.body.style.overflow = panel ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [panel]);

  function changeQuantity(id: string, delta: number) {
    setBag((previous) => ({
      ...previous,
      [id]: Math.max(0, (previous[id] ?? 0) + delta),
    }));
  }
  function addProduct(product: Fragrance) {
    changeQuantity(product.id, 1);
    setPanel("bag");
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <a className="announcement" href="#featured">
        Just arrived · Saffron Dusk <span aria-hidden="true">⟶</span>
      </a>
      <header className="masthead">
        <button
          className="mobile icon"
          aria-label="Open navigation"
          onClick={() => setPanel("menu")}
        >
          <Icon name="menu" />
        </button>
        <nav aria-label="Main navigation">
          {sections.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="brand" href="#main" aria-label="Nafeesathul Mariyam home">
          <Image src="/house-icon.png" alt="" width={36} height={29} />
          <span className="house-wordmark">Nafeesathul Mariyam</span>
        </a>
        <div className="tools">
          <button
            className="icon"
            aria-label="Search fragrances"
            onClick={() => {
              setQuery("");
              setPanel("search");
            }}
          >
            <Icon name="search" />
          </button>
          <button
            className="icon bag"
            aria-label={`Open bag, ${count} items`}
            onClick={() => setPanel("bag")}
          >
            <Icon name="bag" />
            {count > 0 && <b>{count}</b>}
          </button>
        </div>
      </header>
      <main id="main">
        <section ref={hero} className="hero" aria-labelledby="campaign-title">
          <div className="hero-art">
            <Photo
              src="/fragrances/nocturne-campaign.webp"
              alt="Oud Nocturne in amber glass set against black stone and gold silk"
              sizes="100vw"
              priority
            />
          </div>
          <div className="hero-copy">
            <p className="overline">Eau de parfum</p>
            <h1 id="campaign-title">
              Oud <span className="heading-accent">Nocturne</span>
            </h1>
            <p className="hero-notes">
              Black pepper · Smoked oud · Golden amber
            </p>
            <button className="cta light" onClick={() => setPanel(campaign)}>
              Shop Oud Nocturne <Icon name="arrow" />
            </button>
          </div>
          <a
            className="hero-next"
            href="#categories"
            aria-label="Scroll to shopping categories"
          >
            <Icon name="down" />
          </a>
        </section>
        <section
          id="categories"
          className="category-section wrap"
          aria-labelledby="category-title"
        >
          <h2 id="category-title" data-reveal>
            Shop by <span className="heading-accent">category</span>
          </h2>
          <div className="category-tiles" data-reveal>
            {categoryTiles.map((tile) => {
              const content = (
                <>
                  <span className="tile-photo">
                    <Photo src={`/fragrances/${tile.image}.webp`} />
                  </span>
                  <span>
                    {tile.label} <span aria-hidden="true">↗</span>
                  </span>
                </>
              );
              return tile.href ? (
                <a className="category-tile" key={tile.label} href={tile.href}>
                  {content}
                </a>
              ) : (
                <button
                  className="category-tile"
                  key={tile.label}
                  onClick={() => setPanel(tile.shelf!)}
                >
                  {content}
                </button>
              );
            })}
          </div>
          <nav
            className="occasion-links"
            id="occasions"
            aria-label="Shop by occasion"
          >
            <span>Shop by occasion</span>
            {edits.slice(4).map((edit) => (
              <a href={"#" + edit.id} key={edit.id}>
                {edit.name} ↗
              </a>
            ))}
          </nav>
        </section>
        <section
          className="spotlight"
          id="featured"
          aria-labelledby="featured-title"
        >
          <div className="spotlight-art">
            <Photo
              src="/fragrances/saffron-campaign.webp"
              alt="Saffron Dusk nestled in silk"
              sizes="(max-width:720px) 100vw, 60vw"
            />
          </div>
          <div className="spotlight-copy" data-reveal>
            <p className="overline">New in</p>
            <h2 id="featured-title">{spotlight.name}</h2>
            <p>{spotlight.notes.join(" · ")}</p>
            <p className="product-spec">
              {spotlight.size} ml <span> / </span> AED {spotlight.price}
            </p>
            <button className="cta" onClick={() => addProduct(spotlight)}>
              Add to bag <Icon name="bag" />
            </button>
          </div>
        </section>
        <section
          className="family-section wrap"
          id="families"
          aria-labelledby="family-title"
        >
          <h2 data-reveal id="family-title">
            Shop by <span className="heading-accent">scent family</span>
          </h2>
          <div className="family-tiles" data-reveal>
            {[
              ["Oud", "oud", "campaign"],
              ["Floral", "floral", "materials"],
            ].map(([name, id, img]) => (
              <a href={"#" + id} key={id}>
                <Photo
                  src={`/fragrances/${img}.webp`}
                  sizes="(max-width:720px) 90vw, 46vw"
                />
                <span>
                  {name} <Icon name="arrow" />
                </span>
              </a>
            ))}
          </div>
        </section>
        {edits.map((edit) => (
          <FragranceEdit key={edit.id} edit={edit} preview={setPanel} />
        ))}
        <section className="community wrap" aria-labelledby="community-title">
          <h2 id="community-title" data-reveal>
            How we wear it
          </h2>
          <div className="lookbook" data-reveal>
            {[edits[0], edits[1], edits[5], edits[6]].map((edit) => (
              <button key={edit.id} onClick={() => setPanel(edit.products[0])}>
                <Photo src={`/fragrances/${edit.image}.webp`} />
                <span>{edit.products[0].name} ↗</span>
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-grid">
          <a className="footer-brand" href="#main">
            <Image src="/house-icon.png" alt="" width={64} height={50} />
            <span className="house-wordmark">Nafeesathul Mariyam</span>
          </a>
          <div>
            <h3>Perfumes</h3>
            {(Object.keys(shelves) as Shelf[]).map((key) => (
              <button key={key} onClick={() => setPanel(key)}>
                {key}
              </button>
            ))}
          </div>
          <div>
            <h3>Collections</h3>
            {edits.slice(0, 4).map((edit) => (
              <a key={edit.id} href={"#" + edit.id}>
                {edit.name}
              </a>
            ))}
          </div>
          <div>
            <h3>Occasions</h3>
            {edits.slice(4).map((edit) => (
              <a key={edit.id} href={"#" + edit.id}>
                {edit.name}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-base">
          <small>© Nafeesathul Mariyam LLC</small>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-label={
          selected?.name ??
          shelf ??
          (panel === "bag"
            ? "Your bag"
            : panel === "search"
              ? "Fragrance search"
              : "Menu")
        }
        onCancel={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPanel(null);
        }}
      >
        <div className="sheet">
          <button
            className="icon close"
            onClick={() => setPanel(null)}
            aria-label="Close panel"
          >
            <Icon name="close" />
          </button>
          {selected && (
            <>
              <div className="detail-photo">
                <Image
                  src={selected.image}
                  fill
                  sizes="480px"
                  alt={selected.name}
                  unoptimized
                />
              </div>
              <small>{selected.family} · Eau de parfum</small>
              <h2>{selected.name}</h2>

              <dl>
                {selected.notes.map((n, i) => (
                  <div key={n}>
                    <dt>{["Top", "Heart", "Base"][i]}</dt>
                    <dd>{n}</dd>
                  </div>
                ))}
              </dl>
              <button className="cta" onClick={() => addProduct(selected)}>
                Add {selected.size} ml to bag · AED {selected.price}{" "}
                <Icon name="arrow" />
              </button>
            </>
          )}
          {shelf && (
            <>
              <h2>{shelf}</h2>
              <div className="shelf-grid">
                {shelves[shelf].map((p) => (
                  <ProductCard key={p.id} product={p} preview={setPanel} />
                ))}
              </div>
            </>
          )}
          {panel === "search" && (
            <>
              <h2>Find a fragrance</h2>
              <input
                name="fragrance-search"
                autoComplete="off"
                type="search"
                aria-label="Search by name or note"
                placeholder="Search by name or note"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {results.map((p) => (
                <button className="row" key={p.id} onClick={() => setPanel(p)}>
                  {p.name}
                  <span>{p.family}</span>
                </button>
              ))}
              {!results.length && (
                <p>No fragrances found. Try oud, rose or saffron.</p>
              )}
            </>
          )}
          {panel === "menu" && (
            <>
              <h2>Explore</h2>
              {[...sections, ...edits.map((e) => [e.name, "#" + e.id])].map(
                ([name, url]) => (
                  <a
                    className="row"
                    key={name}
                    href={url}
                    onClick={() => setPanel(null)}
                  >
                    {name}
                    <Icon name="arrow" />
                  </a>
                ),
              )}
            </>
          )}
          {panel === "bag" && (
            <>
              <h2>Your bag</h2>
              {count === 0 ? (
                <p>Your bag is empty.</p>
              ) : (
                <>
                  {fragrances
                    .filter((p) => bag[p.id] > 0)
                    .map((p) => (
                      <div className="bag-item" key={p.id}>
                        <strong>{p.name}</strong>
                        <span>AED {p.price * bag[p.id]}</span>
                        <div>
                          <button
                            aria-label={`Remove one ${p.name}`}
                            onClick={() => changeQuantity(p.id, -1)}
                          >
                            −
                          </button>{" "}
                          {bag[p.id]}{" "}
                          <button
                            aria-label={`Add one ${p.name}`}
                            onClick={() => changeQuantity(p.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  <p>
                    Subtotal · AED{" "}
                    {fragrances.reduce(
                      (sum, p) => sum + p.price * (bag[p.id] || 0),
                      0,
                    )}
                  </p>
                  <p className="demo">Demo bag. No payment is collected.</p>
                </>
              )}
              <button
                className="cta"
                onClick={() => setPanel("All fragrances")}
              >
                Explore collection <Icon name="arrow" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
