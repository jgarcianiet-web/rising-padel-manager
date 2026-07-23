import { Engine } from "../engine/Engine.js";
import { GameSaveRepository } from "../database/GameSaveRepository.js";
import { SqliteDatabase } from "../database/SqliteDatabase.js";

export class GameService {
  constructor(engine = new Engine(), saveRepository = new GameSaveRepository(new SqliteDatabase())) { this.engine = engine; this.saveRepository = saveRepository; }
  async initialize() { await this.saveRepository.initialize(); return this; }
  createNewGame() { return this.engine.newGame(); }
  getState() { return this.engine.state; }
  advanceDay() { return this.engine.nextDay(); }
  advanceWeek() { return this.engine.nextWeek(); }
  async saveGame(name, id) { return this.saveRepository.save({ id, name, state: this.engine.state }); }
  async listSaveGames() { return this.saveRepository.list(); }
  async loadGame(id) { const save = await this.saveRepository.load(id); if (save) this.engine.restoreState(save.state); return save; }
  async deleteSaveGame(id) { return this.saveRepository.delete(id); }
}
