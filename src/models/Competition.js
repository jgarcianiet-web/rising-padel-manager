import { CompetitionType } from "../types/enums.js";
export class Competition {
  constructor(data = {}) { this.id = data.id ?? crypto.randomUUID(); this.name = data.name ?? ""; this.type = data.type ?? CompetitionType.LEAGUE; this.startDate = data.startDate ?? null; this.endDate = data.endDate ?? null; this.clubIds = [...(data.clubIds ?? [])]; }
}
