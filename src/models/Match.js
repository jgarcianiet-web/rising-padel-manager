import { MatchStatus } from "../types/enums.js";
export class Match {
  constructor(data = {}) { this.id = data.id ?? crypto.randomUUID(); this.competitionId = data.competitionId ?? null; this.homeClubId = data.homeClubId ?? null; this.awayClubId = data.awayClubId ?? null; this.week = data.week ?? 1; this.round = data.round ?? 1; this.status = data.status ?? MatchStatus.SCHEDULED; this.played = data.played ?? this.status === MatchStatus.PLAYED; this.homeScore = data.homeScore ?? 0; this.awayScore = data.awayScore ?? 0; }
}
