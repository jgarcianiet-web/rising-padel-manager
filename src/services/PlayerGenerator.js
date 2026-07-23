import { GameConfig } from "../config/GameConfig.js";
import { Player } from "../models/Player.js";
import { CourtSide, Gender, Hand } from "../types/enums.js";

const names = {
  [Gender.MALE]: ["Alejandro", "Daniel", "Javier", "Marcos", "Pablo", "Sergio", "Álvaro", "Iván"],
  [Gender.FEMALE]: ["Andrea", "Beatriz", "Carla", "Elena", "Lucía", "Marta", "Paula", "Sofía"],
};
const surnames = ["Álvarez", "Castro", "Domínguez", "Fernández", "García", "López", "Martín", "Navarro", "Romero", "Sánchez"];

export class PlayerGenerator {
  constructor(random) { this.random = random; }

  generate({ id, clubId = null, gender = this.random.pick(Object.values(Gender)), country = "Spain", ability } = {}) {
    const baseAbility = ability ?? this.random.integer(38, 74);
    const attributes = {};
    for (const attribute of ["attack", "defense", "volley", "smash", "lob", "speed", "stamina", "mental"]) {
      attributes[attribute] = Math.min(99, Math.max(20, baseAbility + this.random.integer(-12, 12)));
    }
    return new Player({
      id, firstName: this.random.pick(names[gender]), lastName: this.random.pick(surnames), country, clubId,
      age: this.random.integer(GameConfig.player.minAge, 36), hand: this.random.pick(Object.values(Hand)),
      side: this.random.pick(Object.values(CourtSide)), gender, attributes,
      confidence: this.random.integer(40, 65), morale: this.random.integer(40, 65), potential: Math.min(99, baseAbility + this.random.integer(8, 28)),
      marketValue: baseAbility * baseAbility * 75, salary: baseAbility * 425, contractUntil: 2027 + this.random.integer(0, 3),
    });
  }
}
