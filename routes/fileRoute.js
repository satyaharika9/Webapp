import { Router } from "express";
import multer from "multer";
import { uploadFile, getFile, deleteFile } from "../controllers/filesController.js";

const filesRouter = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: multer.memoryStorage() });

// Routes
filesRouter.post("/", upload.single("file"), uploadFile);
filesRouter.get("/:id", getFile);
filesRouter.delete("/:id", deleteFile);

export default filesRouter;
