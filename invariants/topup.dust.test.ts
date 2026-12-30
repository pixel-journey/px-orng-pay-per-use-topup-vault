import assert from "node:assert/strict";
import test from "node:test";
import { depositVault, emptyVault, planTopup } from "./topup.ts";

const DAPP = "pxrngdapp";

test("999999 cannot buy one call, and one paid credit shrinks a need of 2", () => {
  const short = depositVault(emptyVault(DAPP), 999_999n);
  const missing = planTopup(short, { need: 1 });
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.equal(missing.reason, "vault_empty");

  const exact = depositVault(emptyVault(DAPP), 1_000_000n);
  const one = planTopup(exact, { need: 1 });
  assert.equal(one.ok, true);
  if (one.ok) {
    assert.equal(one.calls, 1);
    assert.equal(one.waxCost, 1_000_000n);
    assert.equal(one.unsignedTransfer.sent, false);
  }

  const shrunk = planTopup({ ...exact, paidCredits: 1 }, { need: 2 });
  assert.equal(shrunk.ok, true);
  if (shrunk.ok) assert.equal(shrunk.calls, 1);

  const over = planTopup(exact, { need: 33 });
  assert.equal(over.ok, false);
  if (!over.ok) assert.equal(over.reason, "bad_calls");
});
