import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { accounts } from "./accounts.mjs";
try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
process.env.NODE_ENV ||= "production";
const root = resolve("dist");
const types = {
  ".html": "text/html",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".css": "text/css",
  ".js": "application/javascript",
};
createServer((req, res) =>
  accounts(req, res, async () => {
    try {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405).end();
        return;
      }
      const path = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      const file = resolve(root, "." + path);
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(404).end();
        return;
      }
      const target = (await stat(file).catch(() => null))?.isFile()
        ? file
        : extname(path)
          ? null
          : resolve(root, "index.html");
      if (!target) {
        res.writeHead(404).end();
        return;
      }
      const body = await readFile(target);
      res.writeHead(200, {
        "Content-Type": types[extname(target)] || "application/octet-stream",
      });
      res.end(req.method === "HEAD" ? undefined : body);
    } catch {
      res.writeHead(404).end();
    }
  }),
).listen(Number(process.env.PORT || 3000));
