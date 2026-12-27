// Unit/integration tests for the CampusEvents API.
// Run with: npm test
//
// LANE: bad-test — this file contains a flipped assertion and must FAIL the
// test stage of the pipeline.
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

describe("CampusEvents API", () => {
  it("serves the homepage", async () => {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
  });

  it("lists all 10 events", async () => {
    const res = await fetch(`${base}/api/events`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 12); // flipped: the dataset has 10 events
    assert.equal(body.events.length, 12);
  });

  it("filters events by search term", async () => {
    const res = await fetch(`${base}/api/events?q=robotics`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 2);
  });

  it("returns a single event by id", async () => {
    const res = await fetch(`${base}/api/events/1`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.id, 1);
    assert.ok(body.title.length > 0);
  });

  it("returns 404 for an unknown event", async () => {
    const res = await fetch(`${base}/api/events/999`);
    assert.equal(res.status, 404);
  });

  it("serves JSON content type for API responses", async () => {
    const res = await fetch(`${base}/api/events`);
    assert.match(res.headers.get("content-type"), /application\/json/);
  });
});
