import { test } from "node:test";
import assert from "node:assert/strict";
import {
  canTransition,
  buildSlipMessage,
  nextTokenNumber,
  whatsAppLink,
  type TokenStatus,
} from "@/lib/queue";

test("allows legal forward progress through the queue", () => {
  assert.equal(canTransition("waiting", "called"), true);
  assert.equal(canTransition("called", "in_consultation"), true);
  assert.equal(canTransition("in_consultation", "completed"), true);
});

test("disallows skipping statuses", () => {
  assert.equal(canTransition("waiting", "in_consultation"), false);
  assert.equal(canTransition("waiting", "completed"), false);
  assert.equal(canTransition("called", "completed"), false);
});

test("allows cancel only from active states", () => {
  assert.equal(canTransition("waiting", "cancelled"), true);
  assert.equal(canTransition("called", "cancelled"), true);
  assert.equal(canTransition("in_consultation", "cancelled"), true);
});

test("blocks everything from terminal states and self-transitions", () => {
  const all: TokenStatus[] = ["waiting", "called", "in_consultation", "completed", "cancelled"];
  for (const to of all) {
    assert.equal(canTransition("completed", to), false);
    assert.equal(canTransition("cancelled", to), false);
  }
  assert.equal(canTransition("waiting", "waiting"), false);
  assert.equal(canTransition("called", "called"), false);
  assert.equal(canTransition("in_consultation", "in_consultation"), false);
});

const slipBase = {
  hospitalName: "Narayani Hospital",
  patientName: "Ramesh Kumar",
  doctorName: "Dr. Anjali Verma",
  tokenNumber: 3,
};

test("builds an issue slip with token number and queue position", () => {
  const msg = buildSlipMessage({ ...slipBase, position: 2 });
  assert.match(msg, /Narayani Hospital/);
  assert.match(msg, /Token 3/);
  assert.match(msg, /Ramesh Kumar/);
  assert.match(msg, /Dr\. Anjali Verma/);
  assert.match(msg, /Position in queue: 2/);
});

test("builds a done message and omits queue position", () => {
  const msg = buildSlipMessage({ ...slipBase, done: true });
  assert.match(msg, /Consultation complete/);
  assert.doesNotMatch(msg, /Position in queue/);
});

test("nextTokenNumber starts at 1 for an empty queue", () => {
  assert.equal(nextTokenNumber([]), 1);
});

test("nextTokenNumber increments past the highest existing number", () => {
  assert.equal(nextTokenNumber([1, 2, 3]), 4);
  assert.equal(nextTokenNumber([1, 2, 5]), 6);
});

test("whatsAppLink strips non-digits and encodes the message", () => {
  const link = whatsAppLink("+91 98765 43210", "Token 1");
  assert.equal(link, "https://wa.me/919876543210?text=Token%201");
});