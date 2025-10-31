import db from "../src/db/database.js";
import { createTask, getUnsyncedTasks } from "../src/services/taskService.js";
import { syncTasksWithServer } from "../src/services/syncService.js";

describe("Sync Service Tests", () => {
  beforeAll(async () => {
    const database = await db;
    await database.exec("DELETE FROM tasks;");
    await createTask({ title: "Offline Task 1" });
    await createTask({ title: "Offline Task 2" });
  });

  afterAll(async () => {
    const database = await db;
    await database.close();
  });

  test("should sync all unsynced tasks and mark them as synced", async () => {
    let unsyncedBefore = await getUnsyncedTasks();
    expect(unsyncedBefore.length).toBeGreaterThan(0);

    await syncTasksWithServer();

    let unsyncedAfter = await getUnsyncedTasks();
    expect(unsyncedAfter.length).toBe(0);
  });
});
