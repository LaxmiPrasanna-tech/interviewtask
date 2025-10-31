import { Router } from "express";
import { SyncService } from "../services/syncService.js";



const router = Router();
const syncService = new SyncService();

// ✅ Trigger synchronization
router.post("/", async (req, res, next) => {
  try {
    const result = await syncService.syncTasks();
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
