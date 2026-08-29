import assert from "node:assert/strict";
import test from "node:test";
import { worldInfoCaptureProfile, worldInfoInterfacePanels } from "../../content/sillytavern/world-info-interface-guide.ts";
import { isSetupScreenshotBlock } from "../../lib/content/setup-screenshot.ts";
import { getWorldInfoInterfacePanel, parseWorldInfoInterfacePanel } from "../../lib/content/world-info-interface-panel.ts";

test("World Info interface manifest keeps stable unique panels and lesson ownership", () => {
  assert.equal(worldInfoCaptureProfile.version, "1.18.0");
  assert.equal(worldInfoCaptureProfile.commit, "51ad27f");
  assert.equal(worldInfoInterfacePanels.length, 5);
  assert.equal(new Set(worldInfoInterfacePanels.map((panel) => panel.id)).size, 5);
  assert.equal(new Set(worldInfoInterfacePanels.map((panel) => panel.number)).size, 5);

  for (const panel of worldInfoInterfacePanels) {
    assert.match(panel.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(panel.title.trim());
    assert.ok(panel.outcome.trim());
    assert.ok(panel.lessons.length);
    assert.ok(panel.lessons.every((lesson) => /^lesson-(?:1[6-9]|20)$/.test(lesson)));
    assert.ok(panel.callouts.length >= 4);
    assert.ok(isSetupScreenshotBlock(panel.screenshot));
  }
});

test("World Info panel parser accepts only known stable IDs", () => {
  assert.equal(parseWorldInfoInterfacePanel("world-info-entry-overview")?.number, "06");
  assert.equal(getWorldInfoInterfacePanel("world-info-matching-sources")?.number, "09");
  assert.equal(parseWorldInfoInterfacePanel("../world-info-entry-overview"), null);
  assert.equal(parseWorldInfoInterfacePanel("https://example.com/panel"), null);
  assert.equal(parseWorldInfoInterfacePanel("unknown-panel"), null);
});
