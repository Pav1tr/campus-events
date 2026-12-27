// LANE: bad-health — unit tests pass, but /health returns 500. Only the
// post-deploy smoke test should catch this before production.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import http from "node:http";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_FILE = join(__dirname, "..", "data", "events.json");
const INDEX_FILE = join(__dirname, "..", "public", "index.html");

export function loadEvents() {
  return JSON.parse(readFileSync(DATA_FILE, "utf8"));
}

export function createApp() {
  return async function handler(req, res) {
    const url = new URL(req.url, "http://localhost");

    const send = (code, body, type = "application/json") => {
      const payload = typeof body === "string" ? body : JSON.stringify(body);
      res.writeHead(code, { "content-type": type });
      res.end(payload);
    };

    try {
      // BROKEN: health endpoint returns 500 (e.g., a bad deploy shipped this).
      if (req.method === "GET" && url.pathname === "/health") {
        return send(500, { status: "error" });
      }

      if (req.method === "GET" && url.pathname === "/api/events") {
        const events = loadEvents();
        const q = (url.searchParams.get("q") || "").toLowerCase();
        const filtered = q
          ? events.filter((e) => e.title.toLowerCase().includes(q))
          : events;
        return send(200, { count: filtered.length, events: filtered });
      }

      const match = url.pathname.match(/^\/api\/events\/(\d+)$/);
      if (req.method === "GET" && match) {
        const event = loadEvents().find((e) => e.id === Number(match[1]));
        if (!event) return send(404, { error: "event not found" });
        return send(200, event);
      }

      if (req.method === "GET" && url.pathname === "/") {
        const html = readFileSync(INDEX_FILE, "utf8");
        return send(200, html, "text/html");
      }

      return send(404, { error: "not found" });
    } catch (err) {
      return send(500, { error: "internal error" });
    }
  };
}

export function createServer() {
  return http.createServer(createApp());
}
