import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";
export default function About() {
  return (
    <div className="store">
      <SEO
        title="Our Story | Econest Living"
        description="The hotel stays and Egyptian cotton that inspired Econest Living bedding."
      />
      <section className="story-hero">
        <div>
          <div className="eyebrow">
            <i />
            Our story
          </div>
          <h1>Bring the hotel feeling home.</h1>
          <p>
            Econest Living began with a detail our founders remembered from
            their travels. Long after leaving a hotel, they could still recall
            the feel of its sheets.
          </p>
        </div>
        <img
          src="/images/econest-hero-ivory-bed.jpg"
          alt="Egyptian cotton sheets layered on a hotel-inspired bed"
        />
      </section>
      <section className="story-text">
        <h2>It began with the cotton.</h2>
        <p>
          That search took our founders to the Nile Delta and to the cotton
          farmers and textile artisans behind the fabric. Their work shapes the
          pieces we make for your home, from the sheen of a sateen pillowcase to
          the fit of a sheet tucked around a mattress.
        </p>
        <Link className="text-link" to="/craftsmanship">
          Discover our cotton <Icon name="arrow" />
        </Link>
      </section>
    </div>
  );
}
