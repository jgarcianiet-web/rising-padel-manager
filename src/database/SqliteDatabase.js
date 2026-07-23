const DATABASE_PATH = "sqlite:rising-padel-manager.db";

/**
 * Small adapter around Tauri's SQL plugin. Keeping the global access here lets
 * the static frontend keep working without a JavaScript bundler.
 */
export class SqliteDatabase {
  constructor(path = DATABASE_PATH, tauriProvider = () => globalThis.__TAURI__) {
    this.path = path;
    this.tauriProvider = tauriProvider;
    this.connection = null;
  }

  async connect() {
    if (this.connection) return this.connection;
    const sql = this.tauriProvider()?.sql;
    if (!sql?.load) throw new Error("SQLite is only available when Rising Pádel Manager runs inside Tauri.");
    this.connection = await sql.load(this.path);
    return this.connection;
  }

  async execute(statement, values = []) { return (await this.connect()).execute(statement, values); }
  async select(statement, values = []) { return (await this.connect()).select(statement, values); }
}
