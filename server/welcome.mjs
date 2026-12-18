// The welcome offer: every new account gets a personal, one-time 11% coupon, shown in its Coupons tab
// and emailed a couple of minutes after sign-up.
import { issueWelcomeCoupon } from "./coupons.mjs";
import { queueWelcomeEmail } from "./email.mjs";

/** Never throws: a problem here must not stop someone from creating their account. */
export async function issueWelcomeOffer(db, env, email) {
  try {
    const user = await db.get("SELECT id,is_admin FROM users WHERE email=?", email);
    if (!user || user.is_admin) return;
    await issueWelcomeCoupon(db, user.id);
    await queueWelcomeEmail(db, env, user.id);
  } catch (error) {
    console.error("Welcome offer failed", error?.message);
  }
}
