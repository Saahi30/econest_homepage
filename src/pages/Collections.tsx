import { useState } from "react";
import { Link } from "react-router-dom";
import { useCatalog } from "@/data/catalog";
import Icon from "@/components/Icon";
import SEO from "@/components/SEO";
import { ProductGrid } from "./Home";
export default function Collections() {
  const { products, colorWays } = useCatalog();
  const [shadeName, setShadeName] = useState("");
  const shade = colorWays.find((c) => c.name === shadeName) ?? colorWays[0];
  const matching =
    shade &&
    products.find((p) => p.variants.some((v) => v.color === shade.name));
  return (
    <section className="store shop-section collection-page">
      <SEO
        title="Shop Bedding | Econest Living"
        description="Explore Egyptian cotton sheet sets, fitted sheets and pillowcases."
      />
      <div className="eyebrow">
        <i />
        The collection
      </div>
      <h1>Shop bedding.</h1>
      <p>
        Build your bed in layers of Egyptian cotton. Choose a style to explore
        its sizes and shades.
      </p>
      <ProductGrid />
      {shade && (
      <section className="fabric collection-palette">
        <img
          src={shade.preview}
          loading="lazy"
          alt={shade.name + " bedroom palette"}
        />
        <div>
          <div className="eyebrow">
            <i />
            The bedding palette
          </div>
          <h2>{shade.name}</h2>
          <p>{shade.description}</p>
          <p className="shade-note">
            Room imagery and screen swatches are approximate. Check the listing
            for your selected colour.
          </p>
          <div className="options" aria-label="Preview a bedding shade">
            {colorWays.map((color) => (
              <button
                type="button"
                key={color.name}
                title={color.name}
                aria-label={color.name}
                aria-pressed={shade.name === color.name}
                onClick={() => setShadeName(color.name)}
              >
                <b style={{ background: color.hex }} />
              </button>
            ))}
          </div>
          {matching && (
            <Link
              className="text-link"
              to={
                "/product/" +
                matching.id +
                "?shade=" +
                encodeURIComponent(shade.name)
              }
            >
              Shop {shade.name.toLowerCase()} bedding{" "}
              <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
      </section>
      )}
    </section>
  );
}
