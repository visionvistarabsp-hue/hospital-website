import { test } from "node:test";
import assert from "node:assert/strict";
import {
  startOfDay,
  startOfNextDay,
  localDayKey,
  buildDayBuckets,
} from "@/lib/dates";

test("startOfDay returns the local start of the given day", () => {
  const d = startOfDay(new Date("2026-08-29T15:30:45.000Z"));
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 7);
  assert.equal(d.getDate(), 29);
  assert.equal(d.getHours(), 0);
  assert.equal(d.getMinutes(), 0);
  assert.equal(d.getSeconds(), 0);
  assert.equal(d.getMilliseconds(), 0);
});

test("startOfNextDay returns the start of the following local day", () => {
  const d = startOfNextDay(new Date("2026-08-29T15:30:45.000Z"));
  assert.equal(d.getDate(), 30);
  assert.equal(d.getHours(), 0);
  assert.equal(d.getMinutes(), 0);
});

test("localDayKey uses the local calendar day, not UTC", () => {
  const inst = new Date("2026-08-28T19:00:00.000Z");
  assert.equal(inst.toISOString().split("T")[0], "2026-08-28");
  assert.equal(localDayKey(inst), "2026-08-29");
  assert.equal(localDayKey(new Date("2026-08-29T10:00:00.000Z")), "2026-08-29");
});

test("buildDayBuckets counts appointments by local calendar day", () => {
  const now = new Date("2026-08-29T12:00:00.000Z");
  const buckets = buildDayBuckets([new Date("2026-08-28T19:00:00.000Z")], 7, now);
  assert.equal(buckets.length, 7);
  const aug29 = buckets.find((b) => localDayKey(b.date) === "2026-08-29");
  const aug28 = buckets.find((b) => localDayKey(b.date) === "2026-08-28");
  assert.equal(aug28?.appointments, 0);
  assert.equal(aug29?.appointments, 1);
});

test("buildDayBuckets ignores appointments outside the window", () => {
  const now = new Date("2026-08-29T12:00:00.000Z");
  const buckets = buildDayBuckets([new Date("2026-08-20T12:00:00.000Z")], 7, now);
  const total = buckets.reduce((s, b) => s + b.appointments, 0);
  assert.equal(total, 0);
});

test("buildDayBuckets only counts an appointment once in the window", () => {
  const now = new Date("2026-08-29T12:00:00.000Z");
  const buckets = buildDayBuckets(
    [new Date("2026-08-29T12:00:00.000Z"), new Date("2026-08-28T20:00:00.000Z")],
    7,
    now
  );
  const aug29 = buckets.find((b) => localDayKey(b.date) === "2026-08-29");
  assert.equal(aug29?.appointments, 2);
});