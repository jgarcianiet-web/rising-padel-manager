export const DIFFICULTIES = Object.freeze({
  accesible: Object.freeze({ label: "Accesible", opponent: 0.96, economy: 1.15, injury: 0.75, scouting: 1 }),
  manager: Object.freeze({ label: "Manager", opponent: 1, economy: 1, injury: 1, scouting: 0.72 }),
  experto: Object.freeze({ label: "Experto", opponent: 1.05, economy: 0.88, injury: 1.25, scouting: 0.48 }),
});

export function difficultyConfig(key = "manager") {
  return DIFFICULTIES[key] ?? DIFFICULTIES.manager;
}

export function createSlotId(mode, now = Date.now()) {
  return `${mode}-${now.toString(36)}`;
}

export function summarizeGame(game) {
  const entity = game?.modo === "carrera" ? game.carrera : game?.clubG;
  const week = Math.max(1, entity?.semana ?? 1);
  return {
    mode: game?.modo ?? "carrera",
    name: entity?.nombre ?? "Partida sin nombre",
    season: Math.floor((week - 1) / 52) + 1,
    week: ((week - 1) % 52) + 1,
    difficulty: game?.dificultad ?? "manager",
    updatedAt: new Date().toISOString(),
  };
}

export function readSlotIndex(storage, legacyKeys = { carrera: "rpm_carrera_v1", club: "rpm_club_v1" }) {
  let index = [];
  try { index = JSON.parse(storage.getItem("rpm_slots_v2") || "[]"); } catch { index = []; }
  for (const [mode, key] of Object.entries(legacyKeys)) {
    const raw = storage.getItem(key);
    const marker = `rpm_migrated_v2_${key}`;
    if (!raw || storage.getItem(marker) || index.some((slot) => slot.legacyKey === key)) continue;
    try {
      const game = JSON.parse(raw);
      const id = createSlotId(mode, 0);
      storage.setItem(`rpm_save_v2_${id}`, raw);
      index.push({ id, legacyKey: key, ...summarizeGame(game) });
      storage.setItem(marker, "1");
    } catch { /* An invalid legacy save remains untouched for manual recovery. */ }
  }
  storage.setItem("rpm_slots_v2", JSON.stringify(index));
  return index.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

export function saveToSlot(storage, game, slotId = createSlotId(game.modo)) {
  const index = readSlotIndex(storage);
  const summary = { id: slotId, ...summarizeGame(game) };
  const next = [summary, ...index.filter((slot) => slot.id !== slotId)];
  storage.setItem(`rpm_save_v2_${slotId}`, JSON.stringify(game));
  storage.setItem("rpm_slots_v2", JSON.stringify(next));
  return summary;
}

export function loadSlot(storage, slotId) {
  const raw = storage.getItem(`rpm_save_v2_${slotId}`);
  return raw ? JSON.parse(raw) : null;
}

export function deleteSlot(storage, slotId) {
  const next = readSlotIndex(storage).filter((slot) => slot.id !== slotId);
  storage.removeItem(`rpm_save_v2_${slotId}`);
  storage.setItem("rpm_slots_v2", JSON.stringify(next));
  return next;
}

export function playerComparison(players, attributeKeys) {
  const rows = attributeKeys.map((key) => ({
    key,
    values: players.map((player) => player?.attrs?.[key] ?? 0),
  }));
  const averages = players.map((_, index) => Math.round(rows.reduce((sum, row) => sum + row.values[index], 0) / Math.max(1, rows.length)));
  return { rows, averages };
}

export function recordHistory(entity, snapshot) {
  entity.historialProgreso ||= [];
  const normalized = { season: snapshot.season, week: snapshot.week, rank: snapshot.rank, points: snapshot.points, money: snapshot.money, level: snapshot.level };
  const last = entity.historialProgreso.at(-1);
  if (last?.season === normalized.season && last?.week === normalized.week) entity.historialProgreso[entity.historialProgreso.length - 1] = normalized;
  else entity.historialProgreso.push(normalized);
  entity.historialProgreso = entity.historialProgreso.slice(-104);
  return entity.historialProgreso;
}

export function balanceReport(results) {
  const count = results.length || 1;
  const wins = results.filter((result) => result.won).length;
  return {
    matches: results.length,
    winRate: Math.round((wins / count) * 1000) / 10,
    averageSets: Math.round((results.reduce((sum, result) => sum + (result.sets ?? 0), 0) / count) * 100) / 100,
    injuriesPer100: Math.round((results.filter((result) => result.injury).length / count) * 1000) / 10,
  };
}
