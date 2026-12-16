import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";
export default function Craftsmanship() {
  return (
    <div className="store">
      <SEO
        title="Our Cotton | Econest Living"
        description="Explore long-staple Egyptian cotton, sateen weave and the details that shape our bedding."
      />
      <section className="story-hero">
        <div>
          <div className="eyebrow">
            <i />
            Our cotton
          </div>
          <h1>Inside the weave.</h1>
          <p>
            Look closely at a fold of sateen. Light catches the raised yarns,
            then falls away into the crease. That same weave gives the fabric
            its smooth touch.
          </p>
        </div>
        <img
          src="/images/econest-sateen-hem.jpg"
          alt="Illustration of a stitched ivory sateen hem and fine weave"
        />
      </section>
      <section className="shop-section story-details">
        {[
          [
            "The fibre",
            "Our bedding starts with long-staple Egyptian cotton. Longer fibres spin into finer, smoother yarn with fewer loose ends at the surface.",
          ],
          [
            "The weave",
            "In a sateen weave, yarn passes over several crossing threads before dipping under. Those longer runs give the sheet its soft sheen and supple drape.",
          ],
          [
            "The finish",
            "Our sheet sets have a 1000 thread count. Fitted sheets come in 800 and 1000 thread counts, with all-around elastic and pockets for mattresses up to 16 inches deep.",
          ],
        ].map(([heading, copy]) => (
          <article key={heading}>
            <h2>{heading}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>
      <div className="story-action">
        <Link className="solid" to="/collections">
          Explore the bedding <Icon name="arrow" />
        </Link>
      </div>
    </div>
  );
}
