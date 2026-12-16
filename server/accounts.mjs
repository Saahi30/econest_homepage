import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readFileSync, readdirSync } from "node:fs";
import { readFile, writeFile, unlink } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { Readable } from "node:stream";
import { handleAccount } from "./account-api.mjs";

let connection;
function database() {
  if (connection) return connection;
  const file = resolve(process.env.ECONEST_DB || ".private/accounts.sqlite");
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  connection = new DatabaseSync(file);
  connection.exec("PRAGMA foreign_keys=ON");
  connection.exec(
    "CREATE TABLE IF NOT EXISTS _migrations(name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)",
  );
  const applied = new Set(
    connection.prepare("SELECT name FROM _migrations").all().map((row) => row.name),
  );
  const dir = resolve("server/migrations");
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (applied.has(name)) continue;
    connection.exec("BEGIN");
    try {
      connection.exec(readFileSync(resolve(dir, name), "utf8"));
      connection.prepare("INSERT INTO _migrations VALUES(?,?)").run(name, Date.now());
      connection.exec("COMMIT");
    } catch (error) {
      connection.exec("ROLLBACK");
      throw error;
    }
  }
  return connection;
}
const mediaTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };
const mediaDir = () => resolve(dirname(resolve(process.env.ECONEST_DB || ".private/accounts.sqlite")), "media");
// Uploaded product photos live on the same private volume as the database.
const media = {
  async put(key, bytes) {
    mkdirSync(mediaDir(), { recursive: true, mode: 0o700 });
    await writeFile(resolve(mediaDir(), key), bytes);
  },
  async get(key) {
    try {
      return { body: await readFile(resolve(mediaDir(), key)), type: mediaTypes[key.split(".")[1]] };
    } catch {
      return null;
    }
  },
  async delete(key) {
    await unlink(resolve(mediaDir(), key)).catch(() => {});
  },
};
const attempts = new Map();
function limit(key) {
  const now = Date.now();
  for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
  const bucket = attempts.get(key) || { count: 0, until: now + 900000 };
  if (++bucket.count > 40) return false;
  attempts.set(key, bucket);
  return true;
}

export async function accounts(req, res, next, payment = process.env) {
  if (!req.url?.startsWith("/api/")) return next();
  const secure =
    process.env.NODE_ENV === "production" || Boolean(req.socket.encrypted);
  const origin =
    (secure ? "https://" : "http://") + (req.headers.host || "localhost");
  const request = new Request(new URL(req.url, origin), {
    method: req.method,
    headers: req.headers,
    ...(req.method === "GET" || req.method === "HEAD"
      ? {}
      : { body: Readable.toWeb(req), duplex: "half" }),
  });
  const response = await handleAccount(
    request,
    {
      get: (sql, ...args) =>
        database()
          .prepare(sql)
          .get(...args),
      run: (sql, ...args) =>
        database()
          .prepare(sql)
          .run(...args),
      all: (sql, ...args) =>
        database()
          .prepare(sql)
          .all(...args),
    },
    {
      secure,
      payment,
      media,
      throttle: (scope = "account") => limit(`${scope}:${req.socket.remoteAddress || "local"}`),
    },
  );
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(await response.text());
}
