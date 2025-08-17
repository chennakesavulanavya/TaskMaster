import { Router } from "express";
import path from "path";
import fs from "fs";

const router = Router();
const uploadDir = process.env.UPLOAD_DIR || "uploads";

router.get("/:filename", (req, res) => {
  const filePath = path.join(uploadDir, req.params.filename);
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: "File not found" });
  res.sendFile(path.resolve(filePath));
});

export default router;
