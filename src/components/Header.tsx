import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { useCart } from "@/cart/CartContext";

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
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const mast = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 761px)");
    function closeAtDesktop() {
      if (desktop.matches) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !mast.current?.contains(event.target)) setOpen(false);
    }
    desktop.addEventListener("change", closeAtDesktop);
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      desktop.removeEventListener("change", closeAtDesktop);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);
  const links = (
    <>
      <NavLink to="/collections" className={location.pathname.startsWith("/product/") ? "current-section" : undefined}>
        Shop bedding
      </NavLink>
      <NavLink to="/craftsmanship">Our cotton</NavLink>
      <NavLink to="/about">Our story</NavLink>
    </>
  );
  return (
    <>
      <div className="ribbon">
        Pure Egyptian cotton <span>✦</span> Everyday luxury
      </div>
      <header className="mast" ref={mast}>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <div className="mast-tools">
          <Link to="/account" aria-label="My account">
            <Icon name="person" />
          </Link>
          <Link to="/cart" className="cart-link" aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}>
            <Icon name="bag" />
            {count > 0 && <span className="cart-count" aria-hidden="true">{count}</span>}
          </Link>
        </div>
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Main navigation" hidden={!open}>
          {links}
          <NavLink to="/account">My account</NavLink>
          <NavLink to="/track">Track order</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
    </>
  );
}
