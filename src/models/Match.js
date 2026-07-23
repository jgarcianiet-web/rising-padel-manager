export class Match {
  constructor(data = {}) { this.id = data.id ?? crypto.randomUUID(); this.competitionId = data.competitionId ?? null; this.homeClubId = data.homeClubId ?? null; this.awayClubId = data.awayClubId ?? null; this.week = data.week ?? 1; this.played = data.played ?? false; this.homeScore = data.homeScore ?? 0; this.awayScore = data.awayScore ?? 0; }
}
