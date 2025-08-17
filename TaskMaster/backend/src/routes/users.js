import { Router } from "express";
import { admin } from "../middleware/auth.js";
import { listUsers, getUser, createUser, updateUser, deleteUser } from "../controllers/userController.js";

const router = Router();

router.get("/", admin, listUsers);
router.post("/", admin, createUser);
router.get("/:id", getUser);
router.put("/:id", admin, updateUser);
router.delete("/:id", admin, deleteUser);

export default router;
