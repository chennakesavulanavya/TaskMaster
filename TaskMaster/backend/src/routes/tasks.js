import { Router } from "express";
import { upload } from "../middleware/upload.js";
import { createTask, listTasks, getTask, updateTask, deleteTask, removeAttachment } from "../controllers/taskController.js";

const router = Router();

router.get("/", listTasks);
router.post("/", upload.array("attachments", 3), createTask);
router.get("/:id", getTask);
router.put("/:id", upload.array("attachments", 3), updateTask);
router.delete("/:id", deleteTask);
router.delete("/:id/attachments/:filename", removeAttachment);

export default router;
