import { Router } from "express";
import { TaskService } from "../services/taskService.js";

const router = Router();
const taskService = new TaskService();

// ✅ Create a task
router.post("/", async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// ✅ Get all tasks
router.get("/", async (req, res, next) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
});

// ✅ Update a task
router.put("/:id", async (req, res, next) => {
  try {
    const updated = await taskService.updateTask(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Task not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// ✅ Delete (soft delete)
router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await taskService.deleteTask(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export default router;
