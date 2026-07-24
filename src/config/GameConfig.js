export const GameConfig = Object.freeze({
  startYear: 2026, seasonWeeks: 52,
  player: Object.freeze({ minAge: 16, maxAge: 40, minLevel: 1, maxLevel: 100, defaultLevel: 50 }),
  world: Object.freeze({ maxPlayers: 5000, maxClubs: 300, defaultClubCount: 12, playersPerClub: 4, freeAgentCount: 24 }),
  calendar: Object.freeze({ leagueStartWeek: 1, doubleRoundRobin: true }),
});
