import db from "../src/db/database.js";
import {
  createTask,
  getAllTasks,
  getUnsyncedTasks,
  markTaskAsSynced,
} from "../src/services/taskService.js";

describe("Task Service Tests", () => {
  beforeAll(async () => {
    const database = await db;
    await database.exec("DELETE FROM tasks;");
  });

  afterAll(async () => {
    const database = await db;
    await database.close();
  });

  test("should create a new task", async () => {
    const task = await createTask({
      title: "Test Task",
      description: "Testing insert",
    });

    expect(task.id).toBeDefined();
    expect(task.title).toBe("Test Task");
    expect(task.synced).toBe(0);
  });

  test("should get unsynced tasks", async () => {
    const tasks = await getUnsyncedTasks();
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks.every((t) => t.synced === 0)).toBe(true);
  });

  test("should mark a task as synced", async () => {
    const unsynced = await getUnsyncedTasks();
    if (unsynced.length > 0) {
      const id = unsynced[0].id!;
      await markTaskAsSynced(id);

      const updated = await getUnsyncedTasks();
      const stillUnsynced = updated.find((t) => t.id === id);
      expect(stillUnsynced).toBeUndefined();
    }
  });

  test("should fetch all tasks", async () => {
    const tasks = await getAllTasks();
    expect(Array.isArray(tasks)).toBe(true);
  });
});
