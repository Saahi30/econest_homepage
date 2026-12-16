import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";

export default function Craftsmanship() {
  return (
    <div className="store">
      <SEO
        title="Our Cotton | Econest Living"
        description="Get to know our 100% long-staple Egyptian cotton, from the fibres and sateen weave to thread count, fit and everyday care."
      />
      <section className="story-hero">
        <div>
          <div className="eyebrow">
            <i />
            Our cotton
          </div>
          <h1>Inside the weave.</h1>
          <p>
            Run your palm over a freshly made bed and you’ll feel the smooth
            surface of our cotton sateen. Lift the sheet and you’ll see how
            easily it falls back into soft folds. Both qualities begin with
            the fibre we choose and the way we weave it.
          </p>
        </div>
        <img
          src="/images/econest-sateen-fold.webp"
          alt="The stitched edge of ivory sateen draped over the corner of a bed"
          width={1500}
          height={1000}
          fetchPriority="high"
        />
      </section>
      <div className="story-body">
        <section className="story-chapter story-chapter-image-first">
          <div>
            <h2>100% long-staple Egyptian cotton.</h2>
            <p>
              Staple is the length of an individual cotton fibre. Longer
              fibres overlap farther when they’re spun together, making it
              possible to spin fine, strong yarn with fewer fibre ends
              sticking out. That smoother yarn is the starting point for the
              soft surface you feel against your skin.
            </p>
            <p>
              We use this cotton in our sheet sets, fitted sheets and
              pillowcases. It has a naturally breathable feel, whether it’s
              the pillowcase against your cheek or the top sheet resting
              across your shoulders.
            </p>
          </div>
          <img
            src="/images/econest-story-cotton.webp"
            alt="Ivory cotton yarn wound onto a wooden spool beside folded fabric"
            width={1500}
            height={1000}
            loading="lazy"
          />
        </section>
        <section className="story-chapter">
          <div>
            <h2>How sateen gets its sheen.</h2>
            <p>
              In a sateen weave, a yarn passes over several crossing threads
              before dipping underneath. This leaves longer stretches of
              yarn at the surface, where they reflect the light and create
              the soft lustre you see along a fold.
            </p>
            <p>
              You can feel that weave when you smooth a pillowcase or pull
              the top sheet over your legs. The surface feels smooth under
              your hand, and the fabric drapes close around you when it settles.
            </p>
          </div>
          <img
            src="/images/econest-sateen-weave.webp"
            alt="Illustrated macro view of fine ivory sateen yarns across a shallow fold"
            width={1500}
            height={1000}
            loading="lazy"
          />
        </section>
        <div className="story-details">
          <section>
            <h2>Thread count and fit.</h2>
            <p>
              Thread count measures how many threads run in both directions
              across a square inch of fabric. Our sheet sets and pillowcase
              sets use a 1000 thread count for a closely woven feel. Our
              fitted sheets come in 800 and 1000 thread counts, depending on
              size, with elastic all the way around and pockets designed
              for mattresses up to 16 inches deep.
            </p>
          </section>
          <section>
            <h2>Care for your cotton.</h2>
            <p>
              For regular laundering, machine wash on a cold, gentle cycle
              and tumble dry on low. Skip bleach and fabric softener, and
              follow the care label on your bedding.
            </p>
          </section>
        </div>
      </div>
      <section className="story-closing">
        <h2>Find the right pieces for your bed.</h2>
        <Link className="solid" to="/collections">
          Explore the bedding <Icon name="arrow" />
        </Link>
      </section>
    </div>
  );
}
