import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { BottleVariant, Fragrance } from "@/data/fragrances";

export function BottlePurchase({
  product,
  selected,
  onChoose,
  onAdd,
}: {
  product: Fragrance;
  selected: BottleVariant;
  onChoose: (variant: BottleVariant) => void;
  onAdd: () => void;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const options = product.variants;

  function positionMenu() {
    const popup = menu.current;
    const anchor = trigger.current;
    if (!popup || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    if (
      rect.bottom <= 0 ||
      rect.top >= window.innerHeight ||
      rect.right <= 0 ||
      rect.left >= window.innerWidth
    ) {
      popup.hidePopover();
      return;
    }
    const width = Math.min(window.innerWidth - 16, Math.max(rect.width, 164));
    popup.style.width = width + "px";
    const height = popup.offsetHeight;
    const above =
      rect.bottom + height + 6 > window.innerHeight && rect.top >= height + 6;
    popup.style.top =
      Math.max(4, above ? rect.top - height - 4 : rect.bottom + 4) + "px";
    popup.style.left =
      Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)) + "px";
    popup.dataset.above = String(above);
  }

  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", positionMenu);
    window.addEventListener("scroll", positionMenu, true);
    return () => {
      window.removeEventListener("resize", positionMenu);
      window.removeEventListener("scroll", positionMenu, true);
    };
  }, [open]);

  function show(index = options.indexOf(selected)) {
    menu.current?.showPopover();
    positionMenu();
    setActive(index);
  }
  function close() {
    menu.current?.hidePopover();
    setActive(null);
  }
  function choose(index: number) {
    onChoose(options[index]);
    close();
  }
  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const index = active ?? options.indexOf(selected);
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        const delta = event.key === "ArrowDown" ? 1 : -1;
        show(
          open
            ? Math.max(0, Math.min(options.length - 1, index + delta))
            : index,
        );
        break;
      }
      case "Home":
        show(0);
        break;
      case "End":
        show(options.length - 1);
        break;
      case "Enter":
      case " ":
        if (active === null) show();
        else choose(active);
        break;
      case "Escape":
        if (!open) return;
        close();
        event.stopPropagation();
        break;
      default: {
        if (!/^\d$/.test(event.key)) return;
        const match = options.findIndex((option) =>
          String(option.size).startsWith(event.key),
        );
        if (match < 0) return;
        show(match);
      }
    }
    event.preventDefault();
  }

  return (
    <div className="bottle-purchase">
      <button
        ref={trigger}
        type="button"
        className="size-trigger"
        role="combobox"
        aria-label={`Bottle size for ${product.name}, ${selected.size} ml, AED ${selected.price}`}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        popoverTarget={id}
        onClick={(event) => {
          event.preventDefault();
          if (open) close();
          else show();
        }}
        onKeyDown={handleKey}
        onBlur={close}
      >
        <span>{selected.size} ml</span>
        <span className="size-price">AED {selected.price}</span>
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <path
            d="m3.5 6 4.5 4 4.5-4"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      </button>
      <div
        ref={menu}
        popover="auto"
        id={id}
        role="listbox"
        aria-label={`Bottle sizes for ${product.name}`}
        className="size-menu"
        onToggle={(event) => {
          if (event.newState === "closed") setActive(null);
        }}
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.map((option, i) => (
          <div
            key={option.sku}
            id={`${id}-${i}`}
            role="option"
            aria-selected={selected.sku === option.sku}
            data-highlighted={i === active}
            onPointerMove={() => setActive(i)}
            onClick={() => choose(i)}
          >
            <span>{option.size} ml</span>
            <span className="size-price">AED {option.price}</span>
            <span aria-hidden="true" className="size-check">
              {selected.sku === option.sku ? "✓" : ""}
            </span>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="purchase-add"
        onClick={onAdd}
        aria-label={`Add ${product.name}, ${selected.size} ml to bag`}
      >
        Add to bag <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
