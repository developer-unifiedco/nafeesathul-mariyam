import type { ReactNode } from "react";
import Image from "next/image";
import type { Edit, Fragrance } from "@/data/fragrances";

export function Photo({
  src,
  sizes = "(max-width: 720px) 48vw, 25vw",
  alt = "",
  priority = false,
}: {
  src: string;
  sizes?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      preload={priority || undefined}
    />
  );
}

export function ProductCard({
  product,
  preview,
  children,
}: {
  product: Fragrance;
  preview: (product: Fragrance) => void;
  children: ReactNode;
}) {
  return (
    <article className="product">
      <button
        type="button"
        className="product-preview"
        onClick={() => preview(product)}
        aria-label={`View ${product.name}`}
      >
        <span className="bottle">
          <Photo src={product.image} />
          <span className="quick" aria-hidden="true">
            ↗
          </span>
        </span>
        <span className="product-info">
          <strong>{product.name}</strong>
        </span>
      </button>
      {children}
    </article>
  );
}

export function FragranceEdit({
  edit,
  renderCard,
}: {
  edit: Edit;
  renderCard: (product: Fragrance) => ReactNode;
}) {
  const editorial = [
    "for-him",
    "for-her",
    "oud",
    "date-night",
    "party",
  ].includes(edit.id);
  return (
    <section
      className={`edit edit-${edit.id}`}
      id={edit.id}
      aria-labelledby={edit.id + "-title"}
    >
      <div className="edit-layout">
        <div className="edit-heading" data-reveal>
          {editorial && (
            <Photo
              src={`/fragrances/${edit.image}.webp`}
              sizes="(max-width: 720px) 100vw, 50vw"
            />
          )}
          <h2 id={edit.id + "-title"}>{edit.name}</h2>
        </div>
        <div className="edit-products" data-reveal>
          {edit.products.map(renderCard)}
        </div>
      </div>
    </section>
  );
}
