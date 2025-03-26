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
// no id for get
filesRouter.get("/", (req, res) => {
    logger.warn("No id passed for GET method");
    return res.status(400).json({ message: "File ID is required" });

});

// no id for delete
filesRouter.delete("/", (req, res) => {
    logger.warn("No id passed for DELETE method");
    return res.status(400).json({ message: "File ID is required" });
});

export default filesRouter;
