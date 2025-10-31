import { initDB, getDB } from "../src/db/database.js";

beforeAll(async () => {
  await initDB;
});

afterAll(async () => {
  const db = getDB;
  if (db) await db.close();
});
