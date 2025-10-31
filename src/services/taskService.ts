import db from "../db/database.js";

export interface Task {
  id?: number;
  title: string;
  description?: string;
  completed?: number;
  synced?: number;
  createdAt?: string;
  updatedAt?: string;
}

// ✅ Create a new task
export async function createTask(task: Task): Promise<Task> {
  const database = await db;
  const { title, description = "", completed = 0, synced = 0 } = task;
  const result = await database.run(
    `INSERT INTO tasks (title, description, completed, synced, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))`,
    [title, description, completed, synced]
  );

  const newTask = await database.get(`SELECT * FROM tasks WHERE id = ?`, [result.lastID]);
  return newTask;
}

// ✅ Fetch all tasks
export async function getAllTasks(): Promise<Task[]> {
  const database = await db;
  const tasks = await database.all(`SELECT * FROM tasks`);
  return tasks;
}

// ✅ Get unsynced tasks
export async function getUnsyncedTasks(): Promise<Task[]> {
  const database = await db;
  const tasks = await database.all(`SELECT * FROM tasks WHERE synced = 0`);
  return tasks;
}

// ✅ Mark a task as synced
export async function markTaskAsSynced(id: number): Promise<void> {
  const database = await db;
  await database.run(
    `UPDATE tasks SET synced = 1, updatedAt = datetime('now') WHERE id = ?`,
    [id]
  );
}

// ✅ Update task details (optional helper)
export async function updateTask(id: number, updates: Partial<Task>): Promise<void> {
  const database = await db;
  const fields = Object.keys(updates)
    .map((key) => `${key} = ?`)
    .join(", ");
  const values = Object.values(updates);
  values.push(id);

  await database.run(
    `UPDATE tasks SET ${fields}, updatedAt = datetime('now') WHERE id = ?`,
    values
  );
}
