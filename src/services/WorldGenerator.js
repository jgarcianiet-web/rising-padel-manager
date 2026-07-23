import { GameConfig } from "../config/GameConfig.js";
import { ClubGenerator } from "./ClubGenerator.js";
import { PlayerGenerator } from "./PlayerGenerator.js";
import { SeededRandom } from "../utils/SeededRandom.js";

export class WorldGenerator {
  constructor(config = GameConfig) { this.config = config; }

  generate({ seed = Date.now(), clubCount = this.config.world.defaultClubCount, playersPerClub = this.config.world.playersPerClub, freeAgentCount = this.config.world.freeAgentCount } = {}) {
    if (clubCount > this.config.world.maxClubs) throw new Error("Club count exceeds the configured world limit.");
    const random = new SeededRandom(seed); const clubGenerator = new ClubGenerator(random); const playerGenerator = new PlayerGenerator(random);
    const clubs = Array.from({ length: clubCount }, (_, index) => clubGenerator.generate(index));
    clubs.forEach((club, index) => { club.id = `club-${index + 1}`; });
    const players = clubs.flatMap((club) => {
      const roster = Array.from({ length: playersPerClub }, (_, playerIndex) => playerGenerator.generate({ id: `${club.id}-player-${playerIndex + 1}`, clubId: club.id, ability: Math.round(club.prestige + random.integer(-10, 10)) }));
      club.playerIds = roster.map((player) => player.id); return roster;
    });
    for (let index = 0; index < freeAgentCount; index += 1) players.push(playerGenerator.generate({ id: `free-agent-${index + 1}` }));
    if (players.length > this.config.world.maxPlayers) throw new Error("Player count exceeds the configured world limit.");
    return { seed, clubs, players };
  }
}
