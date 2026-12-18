Redesign the commerce actions on the product, cart, and checkout screens so the buttons read clearly against the page, form a clear hierarchy, and feel like a premium bedding brand. Keep the existing checkout behavior, copy, form fields, and payment flow intact. Change only visual design and the CSS that supports it.

**Screens**
- Product page buy block in `src/pages/ProductDetail.tsx`: quantity stepper, **Add to cart** (`.solid.add-to-cart`), **Buy now** (`.outline.buy-now`), sold-out notify link.
- Cart in `src/pages/Cart.tsx`: **Checkout** (`.solid.cart-checkout`).
- Checkout in `src/pages/Checkout.tsx` and `src/components/RazorpayCheckout.tsx`: coupon **Apply** (`.outline`), **Pay** (`.solid.checkout-pay`), and the inline direct-checkout form (open, close, pay, apply).

**What is wrong now**
Primary and secondary actions share the same warm family as the page. `.solid` is brown `#654531` with white type; `.outline` sits on `#fffdf8` with a `#d7cfc1` border. On the paper background (`#faf8f3`) they do not separate, so Add to cart, Buy now, Apply, and Pay compete instead of guiding the next step. Sizes are close (about 44–54px) but weight, fill, and emphasis are not. Disabled and busy states only drop opacity.

**Design direction**
Stay inside the existing store tokens in `src/store.css` (`--ink`, `--brown`, `--paper`, `--surface`, `--rule`, `--muted`, `--linen`) and the brand palette in `src/index.css` (navy `#0B1424`, cream `#FFFCF7`, ivory, sage, taupe). Do not introduce a new palette or restyle the marketing `Button` component. The result should feel quiet and editorial: Manrope for controls, generous hit areas, no loud gradients or heavy shadows.

**Hierarchy**
- One primary action per view: **Add to cart** on the product page, **Checkout** on the cart, **Pay** on checkout. Full width, filled, high contrast against the surface behind it, minimum 52px tall, label plus price still readable on one line on mobile.
- One secondary action: **Buy now** and coupon **Apply**. Same height family as the primary, but outline or soft fill so it is obviously second. Apply stays compact beside the code field and does not look like Pay.
- Tertiary: quantity +/−, Close, back links. Smaller, quieter, still at least 44px touch targets.
- Hover, focus-visible, disabled, and busy states must stay obvious. Do not rely on opacity alone for disabled. Focus rings must be visible on cream and on the filled button.

**Contrast**
Meet WCAG AA: 4.5:1 for button labels, 3:1 for borders and icons against the adjacent background. Check filled buttons on `--paper`, `--surface`, and the checkout aside, and outline buttons on those same surfaces. White on brown only counts if the brown is dark enough; if it is not, darken the fill or switch the label to cream. Borders that disappear into `--rule` need a stronger edge.

**Constraints**
- Do not change Razorpay, shipping fields, coupon logic, cart state, routes, or button labels except spacing and wrapping.
- Keep responsive behavior: product buy stack, cart summary, and checkout aside on desktop and a single column on small screens.
- Scope CSS to these commerce controls so collection, hero, and admin buttons do not shift.

**Done when**
A shopper can tell the next step in under a second on the product page, cart, and checkout, on desktop and mobile. Primary, secondary, and tertiary actions are visually distinct, text and borders pass AA against their backgrounds, and disabled, busy, sold-out, and applied-coupon states still look intentional.
