import { ENGINE_STATE_VERSION, deserializeState, serializeState } from "./StateSerializer.js";
import { runMigrations } from "./migrations.js";

export class GameSaveRepository {
  constructor(database) { this.database = database; this.ready = false; }

  async initialize() {
    if (!this.ready) { await runMigrations(this.database); this.ready = true; }
    return this;
  }

  async save({ id = crypto.randomUUID(), name, state, createdAt = new Date().toISOString() }) {
    await this.initialize();
    const updatedAt = new Date().toISOString();
    await this.database.execute(
      `INSERT INTO save_games (id, name, engine_version, state_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET name = excluded.name, engine_version = excluded.engine_version,
       state_json = excluded.state_json, updated_at = excluded.updated_at`,
      [id, name, ENGINE_STATE_VERSION, serializeState(state), createdAt, updatedAt],
    );
    return { id, name, createdAt, updatedAt };
  }

  async list() {
    await this.initialize();
    return this.database.select("SELECT id, name, created_at AS createdAt, updated_at AS updatedAt FROM save_games ORDER BY updated_at DESC");
  }

  async load(id) {
    await this.initialize();
    const [save] = await this.database.select("SELECT * FROM save_games WHERE id = ?", [id]);
    if (!save) return null;
    return { id: save.id, name: save.name, createdAt: save.created_at, updatedAt: save.updated_at, state: deserializeState(save.state_json) };
  }

  async delete(id) {
    await this.initialize();
    await this.database.execute("DELETE FROM save_games WHERE id = ?", [id]);
  }
}
