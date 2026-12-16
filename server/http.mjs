// Request helpers shared by the customer, checkout and admin APIs.
export function reject(status, message) {
  throw Object.assign(new Error(message), { status });
}

export function field(data, key, max) {
  const value = typeof data[key] === "string" ? data[key].trim() : "";
  if (!value || value.length > max)
    reject(400, "Please check the " + key + " field.");
  return value;
}

export async function readBytes(req, limit, message = "Please shorten your entry.") {
  const declared = Number(req.headers.get("content-length"));
  if (declared > limit) reject(413, message);
  const chunks = [];
  let length = 0;
  for await (const chunk of req.body || []) {
    length += chunk.byteLength;
    if (length > limit) reject(413, message);
    chunks.push(chunk);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

export async function readJson(req, limit = 16384) {
  const bytes = await readBytes(req, limit);
  try {
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data && typeof data === "object") return data;
  } catch {}
  reject(400, "Please check your entry.");
}
