import { localDatabase } from "./accounts.mjs";
import { syncAmazonCatalog } from "./amazon-catalog.mjs";

process.loadEnvFile();
const result = await syncAmazonCatalog(localDatabase(), process.env, { force: true });
if (!result) throw new Error("Amazon credentials are missing, or a catalog sync is already running.");
console.log(result);
