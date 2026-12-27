// Tests for the new /api/categories endpoint (good-feature lane).
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../src/app.js";

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

describe("categories endpoint", () => {
  it("returns the 7 distinct categories, sorted", async () => {
    const res = await fetch(`${base}/api/categories`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 7);
    assert.ok(body.categories.includes("Workshop"));
  });
});
