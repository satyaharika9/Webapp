import { Router } from "express";
import multer from "multer";
import { uploadFile, getFile, deleteFile } from "../controllers/filesController.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// Routes
router.post("/", uploadFile);
router.get("/:id", getFile);
router.delete("/:id", deleteFile);

export default router;
