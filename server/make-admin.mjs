// Usage: npm run make-admin -- someone@example.com
// Promotes an existing customer account to admin in the local SQLite database.
// The person must register on /account first. For the Cloudflare D1 database run:
//   npx wrangler d1 execute ACCOUNTS --remote --command "UPDATE users SET is_admin=1 WHERE email='someone@example.com'"
import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Usage: npm run make-admin -- someone@example.com");
  process.exit(1);
}
const file = resolve(process.env.ECONEST_DB || ".private/accounts.sqlite");
const db = new DatabaseSync(file);
let changes;
try {
  ({ changes } = db.prepare("UPDATE users SET is_admin=1 WHERE email=?").run(email));
} catch (error) {
  console.error(
    /is_admin/.test(error.message)
      ? "Database is not migrated yet. Start the dev server once (npm run dev), then retry."
      : error.message,
  );
  process.exit(1);
}
if (!changes) {
  console.error(`No account for ${email} in ${file}. Register it on /account first.`);
  process.exit(1);
}
console.log(`${email} is now an admin.`);
