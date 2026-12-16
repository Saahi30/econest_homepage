import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";

export default function About() {
  return (
    <div className="store">
      <SEO
        title="Our Story | Econest Living"
        description="From a memorable hotel stay to long-staple Egyptian cotton, discover the details behind Econest Living bedding."
      />
      <section className="story-hero">
        <div>
          <div className="eyebrow">
            <i />
            Our story
          </div>
          <h1>Bring the hotel feeling home.</h1>
          <p>
            The light is low, the bed has just been turned down, and the first
            thing you notice is how smooth the sheet feels as you pull it up.
            Long after checking out, our founders could still remember that
            feeling. Econest Living began with the idea of bringing it home.
          </p>
        </div>
        <img
          src="/images/econest-story-evening.webp"
          alt="Ivory sheets turned down beside a softly lit lamp at dusk"
          width={1500}
          height={1000}
          fetchPriority="high"
        />
      </section>
      <div className="story-body">
        <section className="story-chapter story-chapter-image-first">
          <div>
            <h2>It began with the cotton.</h2>
            <p>
              Our search took us to the Nile Delta and to the people behind the
              cloth, from the farmers who grow the cotton to the textile
              artisans who turn fibre into fabric. It taught us to start with
              what you feel every time you get into bed.
            </p>
            <p>
              We chose 100% long-staple Egyptian cotton for the smooth yarn
              its longer fibres make possible. Woven in sateen, it has a gentle
              sheen that catches the light along a fold and a fluid drape you
              notice when you shake out the sheet and let it settle over the bed.
            </p>
            <Link className="text-link" to="/craftsmanship">
              Discover our cotton <Icon name="arrow" />
            </Link>
          </div>
          <img
            src="/images/econest-story-cotton.webp"
            alt="A cotton boll and a spool of yarn beside folded ivory sateen"
            width={1500}
            height={1000}
            loading="lazy"
          />
        </section>
        <section className="story-chapter">
          <div>
            <h2>Care in the places you touch.</h2>
            <p>
              Once the fabric is woven, the shape and finish of each piece
              matter just as much. We pay attention to the edge of the flat
              sheet where you fold it back, and to the way the fitted sheet
              tucks around the mattress. Deep pockets and elastic all the way
              around help keep that bottom layer in place.
            </p>
            <p>
              Slip a pillow into its case and tuck it under the envelope flap.
              The end sits neatly closed, and the smooth side is ready for your
              cheek. These are the details that make an ordinary evening feel
              a little like the first night of a stay you’ve been looking
              forward to.
            </p>
          </div>
          <img
            src="/images/econest-story-finish.webp"
            alt="A close view of the finished edge on an ivory sateen pillowcase"
            width={1500}
            height={1000}
            loading="lazy"
          />
        </section>
      </div>
      <section className="story-closing">
        <h2>Take your time getting up.</h2>
        <p>
          The next morning, the light moves across the sheets and there’s a
          moment before you have to do anything. That’s the part of a hotel
          stay we wanted to bring into everyday life, right down to the feel
          of the cotton against your skin.
        </p>
        <Link className="solid" to="/collections">
          Explore the bedding <Icon name="arrow" />
        </Link>
      </section>
    </div>
  );
}
