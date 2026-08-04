import assert from "node:assert/strict";
import test from "node:test";
import { getGlossaryPopoverPosition } from "../../lib/content/glossary-popover.ts";

test("centers a desktop popover and keeps it inside viewport margins", () => {
  assert.deepEqual(
    getGlossaryPopoverPosition({ top: 300, right: 90, bottom: 330, left: 30, width: 60 }, { width: 1280, height: 720 }),
    { left: 16, top: 290, width: 352, placement: "above" },
  );
  assert.deepEqual(
    getGlossaryPopoverPosition({ top: 300, right: 1270, bottom: 330, left: 1210, width: 60 }, { width: 1280, height: 720 }),
    { left: 912, top: 290, width: 352, placement: "above" },
  );
});

test("places the popover below when there is not enough room above", () => {
  assert.deepEqual(
    getGlossaryPopoverPosition({ top: 40, right: 230, bottom: 70, left: 170, width: 60 }, { width: 390, height: 844 }),
    { left: 22, top: 80, width: 352, placement: "below" },
  );
});

test("shrinks the popover for a 320px viewport", () => {
  const position = getGlossaryPopoverPosition({ top: 200, right: 180, bottom: 230, left: 140, width: 40 }, { width: 320, height: 640 });
  assert.equal(position.width, 288);
  assert.equal(position.left, 16);
});
