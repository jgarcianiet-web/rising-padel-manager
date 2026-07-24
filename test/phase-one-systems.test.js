import test from "node:test";
import assert from "node:assert/strict";
import { balanceReport, difficultyConfig, playerComparison, readSlotIndex, recordHistory, saveToSlot } from "../src/game/PhaseOneSystems.js";

class MemoryStorage {
  constructor() { this.values = new Map(); }
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
}

test("migrates a legacy career without deleting it", () => {
  const storage = new MemoryStorage();
  storage.setItem("rpm_carrera_v1", JSON.stringify({ modo: "carrera", carrera: { nombre: "Lola", semana: 54 } }));
  const [slot] = readSlotIndex(storage);
  assert.equal(slot.name, "Lola");
  assert.equal(slot.season, 2);
  assert.ok(storage.getItem("rpm_carrera_v1"));
  assert.equal(storage.getItem("rpm_migrated_v2_rpm_carrera_v1"), "1");
});

test("keeps several named saves per mode", () => {
  const storage = new MemoryStorage();
  saveToSlot(storage, { modo: "club", dificultad: "experto", clubG: { nombre: "Norte", semana: 1 } }, "club-a");
  saveToSlot(storage, { modo: "club", clubG: { nombre: "Sur", semana: 20 } }, "club-b");
  assert.deepEqual(readSlotIndex(storage).map((slot) => slot.id).sort(), ["club-a", "club-b"]);
});

test("compares attributes and records one snapshot per week", () => {
  const comparison = playerComparison([{ attrs: { fondo: 60, volea: 80 } }, { attrs: { fondo: 70, volea: 50 } }], ["fondo", "volea"]);
  assert.deepEqual(comparison.averages, [70, 60]);
  const entity = {};
  recordHistory(entity, { season: 1, week: 1, rank: 40, points: 0, money: 100, level: 50 });
  recordHistory(entity, { season: 1, week: 1, rank: 39, points: 10, money: 120, level: 51 });
  assert.equal(entity.historialProgreso.length, 1);
  assert.equal(entity.historialProgreso[0].rank, 39);
});

test("difficulty and balance summaries are deterministic", () => {
  assert.equal(difficultyConfig("experto").opponent, 1.05);
  assert.deepEqual(balanceReport([{ won: true, sets: 2 }, { won: false, sets: 3, injury: true }]), { matches: 2, winRate: 50, averageSets: 2.5, injuriesPer100: 50 });
});
