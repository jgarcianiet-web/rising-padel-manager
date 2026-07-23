import { Engine } from "../engine/Engine.js";

/** UI boundary. SQLite and Tauri commands will be added here in Commit 2. */
export class GameService {
  constructor(engine = new Engine()) { this.engine = engine; }
  createNewGame() { return this.engine.newGame(); }
  getState() { return this.engine.state; }
  advanceDay() { return this.engine.nextDay(); }
  advanceWeek() { return this.engine.nextWeek(); }
}
