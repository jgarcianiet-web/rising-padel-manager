import { CompetitionType } from "../types/enums.js";
export class Competition {
  constructor(data = {}) { this.id = data.id ?? crypto.randomUUID(); this.name = data.name ?? ""; this.type = data.type ?? CompetitionType.LEAGUE; this.seasonYear = data.seasonYear ?? null; this.startWeek = data.startWeek ?? 1; this.endWeek = data.endWeek ?? null; this.clubIds = [...(data.clubIds ?? [])]; }
}
