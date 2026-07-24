export const DEFAULT_TACTICS = Object.freeze({
  agres: "normal",
  diana: "repartir",
  red: "equilibrada",
  patron: "mixto",
});

export function normalizeTactics(tactics = {}) {
  return { ...DEFAULT_TACTICS, ...tactics };
}

const average = (values) => Math.round(values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length));

export function scoutingReport(team) {
  const players = team?.jug ?? [];
  const levels = players.map((player) => average(Object.values(player.attrs ?? {})));
  const weakIndex = levels[0] <= levels[1] ? 0 : 1;
  const defense = average(players.flatMap((player) => [player.attrs?.fondo ?? 50, player.attrs?.pared ?? 50, player.attrs?.globo ?? 50]));
  const net = average(players.flatMap((player) => [player.attrs?.volea ?? 50, player.attrs?.bandeja ?? 50, player.attrs?.vibora ?? 50, player.attrs?.remate ?? 50]));
  const suggestions = [];
  if (Math.abs((levels[0] ?? 50) - (levels[1] ?? 50)) >= 4) suggestions.push(`Carga el juego sobre ${players[weakIndex]?.n ?? "el jugador más débil"}.`);
  if (net >= defense + 5) suggestions.push("Evita regalarles la red: usa globos y juega con paciencia.");
  else if (defense >= net + 5) suggestions.push("Su defensa es sólida, pero sufren si les obligas a volear.");
  else suggestions.push("Pareja equilibrada: cambia alturas y no repitas siempre el mismo patrón.");
  return { levels, weakIndex, defense, net, suggestions };
}

export function tacticalShotMultiplier(tactics, shotKey) {
  const plan = normalizeTactics(tactics);
  const construction = ["fondo", "globo", "globoRapido", "chiquita", "bandeja"];
  const finishing = ["volea", "dejada", "vibora", "remate", "remate3", "remate4", "bajada"];
  if (plan.patron === "construir") return construction.includes(shotKey) ? 1.38 : 0.72;
  if (plan.patron === "finalizar") return finishing.includes(shotKey) ? 1.35 : 0.76;
  return 1;
}

export function targetReceiver(tactics, opponentPlayers, fallbackIndex) {
  const plan = normalizeTactics(tactics);
  if (plan.diana === "izquierda") return 0;
  if (plan.diana === "derecha") return 1;
  if (plan.diana === "debil") {
    const levels = opponentPlayers.map((player) => average(Object.values(player.attrs ?? {})));
    return levels[0] <= levels[1] ? 0 : 1;
  }
  return fallbackIndex;
}

export function shotAnalytics(stats, shotLabels = {}) {
  const shots = stats?.shots ?? {};
  return Object.entries(shots)
    .map(([key, value]) => ({ key, label: shotLabels[key] ?? key, attempts: value.attempts ?? 0, winners: value.winners ?? 0, errors: value.errors ?? 0 }))
    .sort((a, b) => b.attempts - a.attempts);
}
