import test from "node:test";
import assert from "node:assert/strict";
import { normalizeTactics, scoutingReport, shotAnalytics, tacticalShotMultiplier, targetReceiver } from "../src/game/MatchTactics.js";

const player = (n, level, overrides = {}) => ({ n, attrs: { fondo: level, pared: level, globo: level, volea: level, bandeja: level, vibora: level, remate: level, ...overrides } });

test("normalizes old tactical saves", () => {
  assert.deepEqual(normalizeTactics({ agres: "agresiva" }), { agres: "agresiva", diana: "repartir", red: "equilibrada", patron: "mixto" });
});

test("scouting identifies the weaker player and court profile", () => {
  const report = scoutingReport({ jug: [player("Ana", 72), player("Bea", 60, { volea: 50, remate: 48 })] });
  assert.equal(report.weakIndex, 1);
  assert.match(report.suggestions[0], /Bea/);
});

test("tactical patterns alter shot selection without forbidding alternatives", () => {
  assert.equal(tacticalShotMultiplier({ patron: "construir" }, "globo"), 1.38);
  assert.equal(tacticalShotMultiplier({ patron: "construir" }, "remate"), 0.72);
});

test("explicit and weak-player targets resolve deterministically", () => {
  const rivals = [player("A", 70), player("B", 55)];
  assert.equal(targetReceiver({ diana: "izquierda" }, rivals, 1), 0);
  assert.equal(targetReceiver({ diana: "debil" }, rivals, 0), 1);
});

test("shot analytics sorts the most used shots first", () => {
  const rows = shotAnalytics({ shots: { globo: { attempts: 7, winners: 1, errors: 0 }, remate: { attempts: 3, winners: 2, errors: 1 } } }, { globo: "Globo" });
  assert.deepEqual(rows.map((row) => row.key), ["globo", "remate"]);
});
