export class Club {
  constructor(data = {}) {
    this.id = data.id ?? crypto.randomUUID(); this.name = data.name ?? ""; this.country = data.country ?? "Spain"; this.city = data.city ?? "";
    this.budget = data.budget ?? 1000000; this.balance = data.balance ?? this.budget; this.fans = data.fans ?? 1000; this.prestige = data.prestige ?? 20;
    this.facilities = { academy: 20, trainingCenter: 20, medicalCenter: 20, ...data.facilities };
    this.sponsorIncome = data.sponsorIncome ?? 0; this.merchandisingIncome = data.merchandisingIncome ?? 0; this.playerIds = [...(data.playerIds ?? [])];
  }
}
