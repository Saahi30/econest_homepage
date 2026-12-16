import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";

export function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="Econest Living home">
      <Icon name="cotton" size={34} />
      <span>
        ECONEST<small>LIVING</small>
      </span>
    </Link>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  const links = (
    <>
      <NavLink to="/collections">Shop bedding</NavLink>
      <NavLink to="/craftsmanship">Our cotton</NavLink>
      <NavLink to="/about">Our story</NavLink>
    </>
  );
  return (
    <>
      <div className="ribbon">
        Pure Egyptian cotton <span>✦</span> Everyday luxury
      </div>
      <header className="mast">
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name="menu" />
        </button>
        <Wordmark />
        <nav className="desktop-nav">{links}</nav>
        <div className="mast-tools">
          <Link to="/account" aria-label="My account">
            <Icon name="person" />
          </Link>
          <Link to="/collections" aria-label="Shop the collection">
            <Icon name="bag" />
          </Link>
        </div>
        {open && (
          <nav className="mobile-nav">
            {links}
            <Link to="/account">My account</Link>
          </nav>
        )}
      </header>
    </>
  );
}
