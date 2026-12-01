import assert from "node:assert/strict";
import { test } from "node:test";
import { numberInputOnChange, numberInputOnCommit } from "./clamped-number-input.ts";

const body = { min: 32, max: 512 };

test("request body limit: partial or out-of-range drafts do not jump to min", () => {
  assert.equal(numberInputOnChange("", body.min, body.max), null);
  assert.equal(numberInputOnChange("   ", body.min, body.max), null);
  assert.equal(numberInputOnChange("abc", body.min, body.max), null);
  assert.equal(numberInputOnChange("-", body.min, body.max), null);
  assert.equal(numberInputOnChange("2", body.min, body.max), null);
  assert.equal(numberInputOnChange("31", body.min, body.max), null);
  assert.equal(numberInputOnChange("513", body.min, body.max), null);
});

test("request body limit: complete in-range values commit immediately and blur clamps", () => {
  assert.equal(numberInputOnChange("32", body.min, body.max), 32);
  assert.equal(numberInputOnChange("128", body.min, body.max), 128);
  assert.equal(numberInputOnChange("512", body.min, body.max), 512);
  assert.equal(numberInputOnChange("32.4", body.min, body.max), 32);
  assert.equal(numberInputOnCommit("", body.min, body.max), 32);
  assert.equal(numberInputOnCommit("2", body.min, body.max), 32);
  assert.equal(numberInputOnCommit("513", body.min, body.max), 512);
});
