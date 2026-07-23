import { GameConfig } from "../config/GameConfig.js";
export class Season {
  constructor(data = {}) { this.id = data.id ?? crypto.randomUUID(); this.year = data.year ?? GameConfig.startYear; this.currentWeek = data.currentWeek ?? 1; this.currentDay = data.currentDay ?? 1; this.started = data.started ?? false; this.finished = data.finished ?? false; }
}
