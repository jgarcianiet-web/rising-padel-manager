import { CourtSide, Gender, Hand, PlayerStatus } from "../types/enums.js";
import { GameConfig } from "../config/GameConfig.js";

export class Player {
  constructor(data = {}) {
    this.id = data.id ?? crypto.randomUUID(); this.firstName = data.firstName ?? ""; this.lastName = data.lastName ?? "";
    this.country = data.country ?? "Spain"; this.gender = data.gender ?? Gender.MALE; this.age = data.age ?? 18; this.clubId = data.clubId ?? null;
    this.hand = data.hand ?? Hand.RIGHT; this.side = data.side ?? CourtSide.LEFT; this.status = data.status ?? PlayerStatus.ACTIVE;
    this.attributes = { attack: 50, defense: 50, volley: 50, smash: 50, lob: 50, speed: 50, stamina: 50, mental: 50, ...data.attributes };
    this.confidence = data.confidence ?? 50; this.morale = data.morale ?? 50; this.fatigue = data.fatigue ?? 0;
    this.potential = data.potential ?? 70; this.marketValue = data.marketValue ?? 100000; this.salary = data.salary ?? 25000; this.contractUntil = data.contractUntil ?? 2028;
  }
  get name() { return `${this.firstName} ${this.lastName}`.trim(); }
  get currentLevel() {
    const values = Object.values(this.attributes); const technical = values.reduce((sum, value) => sum + value, 0) / values.length;
    const condition = (this.confidence + this.morale + (100 - this.fatigue)) / 3;
    return Math.round(Math.min(GameConfig.player.maxLevel, Math.max(GameConfig.player.minLevel, technical * 0.8 + condition * 0.2)));
  }
}
