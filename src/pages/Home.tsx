import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FabricZoom, RoomComparison } from "@/components/BeddingFeatures";
import Icon from "@/components/Icon";
import SEO from "@/components/SEO";
import { colorWays } from "@/data";
import { editorialPhoto, shopCategory, startingPriceLabel, useCatalog, type Product } from "@/data/catalog";

const bedroomPhotos = new Map([
  ["Ivory", "/images/econest-home-ivory.webp"],
  ["Sage", "/images/econest-home-sage.webp"],
  ["Light Blue", "/images/econest-home-blue.webp"],
]);
const bedrooms = colorWays.flatMap((room) => {
  const preview = bedroomPhotos.get(room.name);
  return preview ? [{ ...room, preview }] : [];
});

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="product-grid">
      {products.map((product) => {
        const editorial = editorialPhoto(product);
        return (
          <Link className={`product-card${product.source === "amazon" && !editorial ? " amazon-card" : ""}`} key={product.id} to={"/product/" + product.id}>
            <div className="card-photo">
              <img loading="lazy" src={editorial?.url || product.image || "/images/econest-cotton-drape.webp"} alt="" />
            </div>
            <div className="card-body">
              <div className="card-category">{shopCategory(product)}</div>
              <div className="card-title">
                <h3>{product.name}</h3>
                <Icon name="arrow" />
              </div>
              <div className="card-purchase">
                <span>{startingPriceLabel(product)}</span>
                <span>{product.colors.length} {product.colors.length === 1 ? "colour" : "colours"}</span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export default function Home() {
  const { products } = useCatalog();
  const featured = ["sheet-set", "fitted-sheet", "pillowcase-set"].flatMap((id) => {
    const product = products.find((item) => item.id === id);
    return product ? [product] : [];
  });
  const [index, setIndex] = useState(0);
  const [slides, setSlides] = useState<{ current: number; previous: number | null }>({
    current: 0,
    previous: null,
  });
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const room = bedrooms[slides.current];

  useEffect(() => {
    if (index === slides.current) return;
    let cancelled = false;
    const next = new Image();
    next.src = bedrooms[index].preview;
    void next.decode().then(
      () => {
        if (!cancelled) setSlides({ current: index, previous: slides.current });
      },
      () => {
        // Keep the current photo in place if the incoming image cannot load.
      },
    );
    return () => { cancelled = true; };
  }, [index, slides.current]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % bedrooms.length);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);
  return (
    <div className="store">
      <SEO
        title="Econest Living | Egyptian Cotton Bedding"
        description="Discover the softer side of living with Egyptian cotton sheet sets, fitted sheets and pillowcases."
      />
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <i />
            Egyptian cotton bedding
          </div>
          <h1>
            The softer side
            <br />
            of <em>living.</em>
          </h1>
          <p>
            Long-staple Egyptian cotton, woven into soft, luminous bedding for
            nights worth lingering in.
          </p>
          <Link className="solid" to="/collections">
            Shop the collection <Icon name="arrow" size={19} />
          </Link>
          <div className="cotton-seal" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <path
                  id="seal-ring"
                  d="M50,50m-36,0a36,36 0 1,1 72,0a36,36 0 1,1 -72,0"
                />
              </defs>
              <circle cx="50" cy="50" r="48" />
              <text>
                <textPath href="#seal-ring" textLength="226">
                  ECONEST LIVING · PURE COTTON ·{" "}
                </textPath>
              </text>
            </svg>
            <Icon name="cotton" size={38} />
          </div>
        </div>
        <div className="hero-photo">
          {[slides.previous, slides.current].map((slideIndex) => {
            if (slideIndex === null) return null;
            const slide = bedrooms[slideIndex];
            const active = slideIndex === slides.current;
            return (
              <img
                key={slide.preview}
                className={active && slides.previous !== null ? "hero-photo-entering" : undefined}
                fetchPriority={slides.previous === null ? "high" : "auto"}
                src={slide.preview}
                alt={active ? slide.name + " Egyptian cotton bedding in a sunlit bedroom" : ""}
                aria-hidden={active ? undefined : true}
              />
            );
          })}
          <div className="photo-caption">
            <span className="photo-label">COLOR INSPIRATION</span>
            <span aria-live={playing ? "off" : "polite"}>{room.name}</span>
          </div>
          <div className="photo-controls">
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={
                playing ? "Pause bedding slideshow" : "Play bedding slideshow"
              }
            >
              <Icon name={playing ? "pause" : "play"} size={16} />
            </button>
            {[-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setIndex(
                    (current) =>
                      (current + step + bedrooms.length) % bedrooms.length,
                  );
                }}
                aria-label={
                  step < 0 ? "Previous bedding shade" : "Next bedding shade"
                }
              >
                <Icon
                  name="arrow"
                  size={17}
                  style={{ transform: step < 0 ? "rotate(180deg)" : undefined }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="quality" aria-label="Bedding details">
        {(
          [
            ["cotton", "100% Egyptian cotton", "Long-staple fibres"],
            ["thread", "Up to 1000 thread count", "Smooth sateen weave"],
            ["wind", "Naturally breathable", "Comfort in every layer"],
          ] as const
        ).map(([icon, title, desc]) => (
          <div key={icon}>
            <Icon name={icon} size={30} />
            <span>
              <strong>{title}</strong>
              <small>{desc}</small>
            </span>
          </div>
        ))}
      </section>
      <section className="shop-section">
        <div className="eyebrow">
          <i />
          The collection
        </div>
        <div className="section-heading">
          <h2>Dress your bed.</h2>
          <Link className="text-link" to="/collections">
            Shop all bedding <Icon name="arrow" size={17} />
          </Link>
        </div>
        <ProductGrid products={featured.length ? featured : products.slice(0, 3)} />
      </section>
      <RoomComparison />
      <FabricZoom />
    </div>
  );
}
