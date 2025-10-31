import { getUnsyncedTasks, markTaskAsSynced } from "./taskService.js";

interface RemoteTask {
  id?: number;
  title: string;
  description?: string;
  completed?: number;
}

// Simulate remote sync
export async function syncTasksWithServer(): Promise<void> {
  const unsyncedTasks = await getUnsyncedTasks();

  for (const task of unsyncedTasks) {
    // Simulate sending to remote server
    console.log(`Syncing task: ${task.title}`);
    await new Promise((resolve) => setTimeout(resolve, 100)); // simulate delay

    // After successful sync
    await markTaskAsSynced(task.id!);
  }

  console.log("✅ All unsynced tasks have been synced successfully.");
}
