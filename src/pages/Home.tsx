import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/Icon";
import SEO from "@/components/SEO";
import { colorWays } from "@/data";
import { useCatalog } from "@/data/catalog";

const bedrooms = colorWays.filter(({ name }) =>
  ["Ivory", "Sage", "Light Blue"].includes(name),
);
const cardCopy: Record<string, [string, string]> = {
  "sheet-set": ["Sheet Sets", "The complete Egyptian cotton bed"],
  "fitted-sheet": ["Fitted Sheets", "Deep pockets and a smooth sateen finish"],
  "pillowcase-set": ["Pillowcases", "A soft finishing layer"],
};
export function ProductGrid() {
  const { products } = useCatalog();
  return (
    <div className="product-grid">
      {products.map((p) => (
        <Link className="product-card" key={p.id} to={"/product/" + p.id}>
          <div className="card-photo">
            <img loading="lazy" src={p.image} alt={p.name} />
          </div>
          <div className="card-title">
            <h3>{cardCopy[p.id]?.[0] ?? p.name}</h3>
            <Icon name="arrow" />
          </div>
          <p>{cardCopy[p.id]?.[1] ?? p.tagline}</p>
        </Link>
      ))}
    </div>
  );
}
export default function Home() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const room = bedrooms[index];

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
          <img
            key={room.preview}
            fetchPriority={index === 0 ? "high" : "auto"}
            src={room.preview}
            alt={room.name + " Egyptian cotton bedding in a sunlit bedroom"}
          />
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
        <ProductGrid />
      </section>
      <section className="fabric">
        <img
          src="/images/econest-sateen-hem.jpg"
          alt="Illustration of a stitched ivory sateen hem and fine weave"
          loading="lazy"
        />
        <div>
          <div className="eyebrow">
            <i />
            Our cotton
          </div>
          <h2>A closer feel.</h2>
          <p>
            Long cotton fibres spin into smooth yarn. A sateen weave brings
            those yarns to the surface, giving the sheets their gentle sheen and
            fluid drape.
          </p>
          <Link className="text-link" to="/craftsmanship">
            Explore our cotton <Icon name="arrow" size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
