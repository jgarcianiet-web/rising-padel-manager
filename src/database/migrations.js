export const migrations = [
  `CREATE TABLE IF NOT EXISTS save_games (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    engine_version INTEGER NOT NULL,
    state_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  "CREATE INDEX IF NOT EXISTS idx_save_games_updated_at ON save_games(updated_at DESC)",
];

export async function runMigrations(database) {
  for (const statement of migrations) await database.execute(statement);
}
