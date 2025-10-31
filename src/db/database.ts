import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";

export async function initDB(): Promise<Database> {
  const db = await open({
    filename: ":memory:", // for tests, use in-memory DB
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      synced INTEGER DEFAULT 0,        -- ✅ Added this column
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

export default initDB;
