import { Router } from "express";
import multer from "multer";
import { uploadFile, getFile, deleteFile } from "../controllers/filesController.js";
import logger from "../logger/logger.js";
import client from "../logger/metrics.js";

const filesRouter = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: multer.memoryStorage() });

// Routes
filesRouter.post("/", upload.single("file"), uploadFile);
filesRouter.get("/:id", getFile);
filesRouter.delete("/:id", deleteFile);
// no id for get
filesRouter.get("/", (req, res) => {
    logger.error("No id passed for GET method");
    client.increment("file.get.missing_id");
    return res.status(400).json({ message: "File ID is required" });

});

// no id for delete
filesRouter.delete("/", (req, res) => {
    logger.error("No id passed for DELETE method");
    client.increment("file.get.missing_id");
    return res.status(400).json({ message: "File ID is required" });
});

const methodNotAllowed = (req, res) => {
    logger.error(`Method ${req.method} not allowed on ${req.originalUrl}`);
    client.increment(`file.method_not_allowed.${req.method.toLowerCase()}`);
    return res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).json({});
};

["put", "patch", "post", "head"].forEach(method => {
    filesRouter[method]("/:id", methodNotAllowed);
    filesRouter[method]("/", methodNotAllowed);
});

export default filesRouter;
