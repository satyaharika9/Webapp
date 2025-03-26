import { Router } from "express";
import multer from "multer";
import { uploadFile, getFile, deleteFile } from "../controllers/filesController.js";
import logger from "../logger/logger.js";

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

const methodNotAllowed = (req, res) => {
    logger.warn(`Method ${req.method} not allowed on ${req.originalUrl}`);
    return res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).json({});
};

filesRouter.put("/", methodNotAllowed);
filesRouter.patch("/", methodNotAllowed);

filesRouter.put("/:id", methodNotAllowed);
filesRouter.patch("/:id", methodNotAllowed);
filesRouter.post("/:id", methodNotAllowed);

export default filesRouter;
