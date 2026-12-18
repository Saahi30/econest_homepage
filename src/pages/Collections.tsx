import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { editorialPhoto, isProductAvailable, shopCategory, startingPriceLabel, useCatalog } from "@/data/catalog";
import Icon from "@/components/Icon";
import SEO from "@/components/SEO";
import { ProductGrid } from "./Home";
import "@/collections.css";

const beddingCategories = [
  {
    id: "sheet-sets",
    name: "Sheet sets",
    featuredId: "sheet-set",
    description: "Dress the whole bed in Egyptian cotton sateen. A matching flat sheet, fitted sheet and pillowcases bring together the soft drape and gentle sheen of a freshly turned-down hotel bed.",
    image: "/images/econest-editorial-sheet-set.webp",
    alt: "Ivory cotton sheet set layered on an oak bed",
  },
  {
    id: "fitted-sheets",
    name: "Fitted sheets",
    featuredId: "fitted-sheet",
    description: "Start with a smooth surface. Deep pockets reach around the mattress, and elastic runs all the way around to help keep the sheet tucked in as you move.",
    image: "/images/econest-editorial-fitted-sheet.webp",
    alt: "The clean edge of an ivory fitted sheet wrapped around a mattress corner",
  },
  {
    id: "pillowcases",
    name: "Pillowcases",
    featuredId: "pillowcase-set",
    description: "The layer closest to your skin deserves the same care. Smooth cotton sateen feels soft against your cheek, while an envelope closure keeps the pillow neatly tucked inside.",
    image: "/images/econest-editorial-pillowcase-set.webp",
    alt: "Two softly lit cotton sateen pillowcases with neatly finished edges",
  },
];

export default function Collections() {
  const catalog = useCatalog();
  const { colorWays, ready } = catalog;
  const products = useMemo(() => catalog.products.filter(isProductAvailable), [catalog.products]);
  const { hash, search } = useLocation();
  const [shadeName, setShadeName] = useState("");
  const shade = colorWays.find((color) => color.name === shadeName) ?? colorWays[0];
  const matching = shade && products.find((product) =>
    product.variants.some((variant) => variant.color === shade.name),
  );
  const sections = beddingCategories.map((category) => {
    const group = products.filter((product) => shopCategory(product) === category.name);
    const featured = group.find((product) => product.id === category.featuredId) ?? group[0];
    return { ...category, featured, others: group.filter((product) => product !== featured) };
  });
  const otherBedding = products.filter((product) =>
    !beddingCategories.some((category) => category.name === shopCategory(product)),
  );
  const legacyCategory = new URLSearchParams(search).get("category");
  const legacySection = beddingCategories.find(({ name }) => name === legacyCategory)?.id;
  const target = hash.slice(1) || legacySection
    || (otherBedding.some((product) => shopCategory(product) === legacyCategory) ? "more-bedding" : "");

  useEffect(() => {
    if (!target) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [target, ready]);

  return (
    <div className="store collections">
      <SEO
        title="Shop Bedding | Econest Living"
        description="Shop our focused collection of Egyptian cotton sheet sets, fitted sheets and pillowcases, crafted for a smooth feel and a neat fit."
      />
      <section className="collections-hero" aria-labelledby="collections-title">
        <div className="collections-hero-copy">
          <div className="eyebrow"><i /> The collection</div>
          <h1 id="collections-title">A <span>well-made</span> bed.</h1>
          <p>
            Shop sheet sets, fitted sheets and pillowcases woven from
            long-staple Egyptian cotton for a smooth feel and a neat fit.
          </p>
        </div>
        <img
          src="/images/econest-collections-hero.webp"
          alt="A neatly turned-down sheet set with a smooth fitted corner and matching ivory pillowcases"
          width={1500}
          height={1000}
          fetchPriority="high"
        />
      </section>

      <nav className="collections-nav" aria-label="Shop by bedding type">
        {beddingCategories.map(({ id, name }) => (
          <a key={id} href={"#" + id}>
            <img src={"/images/econest-icon-" + id + ".webp"} alt="" width={160} height={160} />
            <span>{name}</span>
            <Icon name="arrow" size={17} style={{ transform: "rotate(90deg)" }} />
          </a>
        ))}
        {otherBedding.length > 0 && (
          <a href="#more-bedding">
            <span>More bedding</span>
            <Icon name="arrow" size={17} style={{ transform: "rotate(90deg)" }} />
          </a>
        )}
      </nav>

      <div className="collections-body">
        {sections.map(({ id, name, description, image, alt, featured, others }) => {
          const photo = featured && editorialPhoto(featured);
          const rawPhoto = featured && !photo && featured.image;
          const offer = featured && startingPriceLabel(featured);
          return (
            <section key={id} className="collections-category" id={id} tabIndex={-1} aria-labelledby={id + "-title"}>
              <div className="collections-category-feature">
                <figure className={rawPhoto ? "collections-category-photo catalog-photo" : "collections-category-photo"}>
                  <img
                    src={photo?.url || rawPhoto || image}
                    alt={photo?.alt || (rawPhoto ? featured?.name : alt)}
                    width={1440}
                    height={960}
                    loading="lazy"
                  />
                </figure>
                <div className="collections-category-copy">
                  <h2 id={id + "-title"}>{name}</h2>
                  <p>{description}</p>
                  {featured ? (
                    <>
                      {featured.highlights.length > 0 && (
                        <ul className="collections-specs" aria-label="Product details">
                          {featured.highlights.slice(0, 3).map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                      <div className="collections-category-action">
                        <Link className="solid" to={"/product/" + featured.id}>
                          Shop {name.toLowerCase()} <Icon name="arrow" size={17} />
                        </Link>
                        {offer !== "View options" && <span>{offer}</span>}
                      </div>
                    </>
                  ) : (
                    <p role="status">{ready ? "Currently unavailable." : "Loading bedding…"}</p>
                  )}
                </div>
              </div>
              {others.length > 0 && <ProductGrid products={others} />}
            </section>
          );
        })}

        {otherBedding.length > 0 && (
          <section id="more-bedding" className="collections-category" tabIndex={-1} aria-labelledby="more-bedding-title">
            <h2 id="more-bedding-title">More bedding</h2>
            <ProductGrid products={otherBedding} />
          </section>
        )}

        {shade && (
          <section className="fabric collection-palette" aria-labelledby="collections-palette-title">
            <img src={shade.preview} loading="lazy" alt={shade.name + " bedroom palette"} />
            <div>
              <div className="eyebrow"><i /> The bedding palette</div>
              <div aria-live="polite">
                <h2 id="collections-palette-title">{shade.name}</h2>
                <p>{shade.description}</p>
              </div>
              <p className="shade-note">
                Room imagery and screen swatches are approximate. Check the listing for your selected colour.
              </p>
              <div className="options" role="group" aria-label="Preview a bedding shade">
                {colorWays.map((color) => (
                  <button
                    type="button"
                    key={color.name}
                    aria-pressed={shade.name === color.name}
                    onClick={() => setShadeName(color.name)}
                  >
                    <b aria-hidden="true" style={{ background: color.hex }} />
                    {color.name}
                  </button>
                ))}
              </div>
              {matching && (
                <Link
                  className="text-link"
                  to={"/product/" + matching.id + "?shade=" + encodeURIComponent(shade.name)}
                >
                  Shop {shade.name.toLowerCase()} bedding <Icon name="arrow" size={16} />
                </Link>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
