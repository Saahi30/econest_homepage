import { Link } from "react-router-dom";
import { Wordmark } from "./Header";
export default function Footer() {
  return (
    <footer className="store-footer">
      <Wordmark />
      <nav aria-label="Explore Econest">
        <Link to="/collections">Shop bedding</Link>
        <Link to="/craftsmanship">Our cotton</Link>
        <Link to="/about">Our story</Link>
        <Link to="/account">My account</Link>
        <Link to="/track">Track order</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <small>© {new Date().getFullYear()} Econest Living</small>
    </footer>
  );
}
