import { Club } from "../models/Club.js";

const cities = ["Madrid", "Barcelona", "Valencia", "Sevilla", "Málaga", "Bilbao", "Zaragoza", "Valladolid", "Murcia", "Alicante", "Granada", "Palma"];
const suffixes = ["Pádel Club", "Racquet Club", "Aces", "Sporting", "Elite", "Arena"];

export class ClubGenerator {
  constructor(random) { this.random = random; this.availableCities = [...cities]; }

  generate(index) {
    const city = this.availableCities.length ? this.availableCities.shift() : this.random.pick(cities);
    const prestige = this.random.integer(18, 68);
    const budget = prestige * prestige * 550;
    return new Club({ name: `${city} ${this.random.pick(suffixes)}`, city, prestige, budget, balance: budget, fans: prestige * this.random.integer(350, 700), sponsorIncome: prestige * 1400, merchandisingIncome: prestige * 320 });
  }
}
