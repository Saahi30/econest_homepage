import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Icon from "@/components/Icon";

const questions = [
  [
    "How do I choose my bedding?",
    "Open a product to see its sizes and available shades. For fitted sheets, measure your mattress depth and check the details for your selection.",
  ],
  [
    "How should I care for my bedding?",
    "Machine wash on a gentle, cold cycle and tumble dry on low. Avoid bleach and fabric softeners, and follow the care label on your item.",
  ],
  [
    "Where can I see shipping options?",
    "Email us with the item you’re interested in and your delivery location to ask about shipping options.",
  ],
  [
    "Where can I find my order?",
    "Purchases completed on Amazon appear in your Amazon order history. You can reach it from your Econest account.",
  ],
];
export default function Contact() {
  return (
    <section className="store shop-section collection-page contact-page">
      <SEO
        title="Contact | Econest Living"
        description="Get in touch for bedding, sizing, wholesale and order questions."
      />
      <div className="eyebrow">
        <i />
        Contact
      </div>
      <h1>Get in touch.</h1>
      <p>
        For help with sizing, fabric, shipping or wholesale enquiries, write to our team.
      </p>
      <a className="text-link" href="mailto:Econestexport@gmail.com">
        Econestexport@gmail.com <Icon name="external" size={16} />
      </a>
      <h2>Common questions</h2>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Link className="text-link" to="/account">
        My account <Icon name="arrow" size={16} />
      </Link>
    </section>
  );
}
