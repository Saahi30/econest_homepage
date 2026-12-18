import { handleAccount } from "./account-api.mjs";
import { reconcileLiveCheckout } from "./live-checkout.mjs";
import { syncAmazonCatalog } from "./amazon-catalog.mjs";
import { processMcf } from "./mcf.mjs";
import { processEmails } from "./email.mjs";

function database(binding) {
  const statement = (sql, args) => binding.prepare(sql).bind(...args);
  return {
    get: (sql, ...args) => statement(sql, args).first(),
    all: async (sql, ...args) => (await statement(sql, args).all()).results,
    run: async (sql, ...args) => (await statement(sql, args).run()).meta,
  };
}

function mediaStore(bucket) {
  if (!bucket) return undefined;
  return {
    put: (key, bytes, type) => bucket.put(key, bytes, { httpMetadata: { contentType: type } }),
    get: async (key) => {
      const object = await bucket.get(key);
      return object && { body: object.body, type: object.httpMetadata?.contentType || "application/octet-stream" };
    },
    delete: (key) => bucket.delete(key),
  };
}

export default {
  async scheduled(event, env) {
    const db = database(env.ACCOUNTS);
    // Give catalog pagination its own invocation, so it does not consume the order jobs' request budget.
    const jobs = event.cron === "2-59/5 * * * *" ? [syncAmazonCatalog] : [reconcileLiveCheckout, processMcf, processEmails];
    for (const job of jobs) {
      try {
        await job(db, env);
      } catch (error) {
        console.error("Scheduled job failed", job.name, error?.message);
      }
    }
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    return handleAccount(
      request,
      database(env.ACCOUNTS),
      {
        secure: url.protocol === "https:",
        payment: env,
        media: mediaStore(env.MEDIA),
        throttle: async (scope = "account") =>
          (
            await env.AUTH_RATE.limit({
              key: `${scope}:${request.headers.get("CF-Connecting-IP") || "local"}`,
            })
          ).success,
      },
    );
  },
};
