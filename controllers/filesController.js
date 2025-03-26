import { File } from "../models/database.js";
import { v4 as uuidv4 } from "uuid";
import AWS from "aws-sdk";
import multer from "multer";
import dotenv from "dotenv";
import logger from "../logger/logger.cjs";
import client from "../logger/metrics.js";
import { cli } from "winston/lib/winston/config/index.js";

dotenv.config();

AWS.config.update({
    accessKeyId: process.env.AWS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
    region: process.env.AWS_REGION
});

const s3 = new AWS.S3({
    region: process.env.AWS_REGION
});

const bucketName = process.env.AWS_BUCKET_NAME;
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Upload File API: POST /v1/file
export const uploadFile = async (req, res) => {
    const start = Date.now();
    client.increment('file.upload.count');
    logger.info("Received file upload request");

    if (!req.file) {
        logger.warn("No file provided in upload request");
        return res.status(400).json({ message: "No file uploaded" });
    }

    const file_id = uuidv4();

    try {
        const s3Start = Date.now();
        const s3Response = await s3.upload({
            Bucket: bucketName,
            Key: file_id,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        }).promise();
        client.timing('s3.upload.duration', Date.now() - s3Start);// db timing
        const dbStart = Date.now();
        const newFile = await File.create({
            id: file_id,
            fileName: req.file.originalname,
            fileUrl: s3Response.Location,
            fileSize: req.file.size,
            uploadDate: new Date()
        });
        client.timing('db.insert.duration', Date.now() - dbStart);
        client.timing('file.upload.duration', Date.now() - start); // total duration

        logger.info(`File uploaded successfully: ${file_id}`);

        return res.status(201).json({
            id: newFile.id,
            file_name: newFile.fileName,
            url: newFile.fileUrl,
            upload_date: newFile.uploadDate
        });

    } catch (error) {
        logger.error("File upload failed", error);
        return res.status(400).json({ message: "Unable to upload file. Please try again." });
    }
};

// Get File Metadata API: GET /v1/file/:id
export const getFile = async (req, res) => {
    const fileId = req.params.id;
    const start = Date.now(); // 🔹 For timing
    client.increment('file.get.count'); 


    if (!fileId) {
        logger.warn("Missing file ID in request");
        return res.status(400).json({ message: "File ID is required" });
    }

    try {
        const dbStart = Date.now();
        const file = await File.findByPk(fileId);
        client.timing('db.query.duration', Date.now() - dbStart);

        if (!file) {  
            logger.warn(`File not found: ${fileId}`);
            return res.status(404).json({ message: "File not found" });
        }
        client.timing('file.get.duration', Date.now() - start);
        return res.status(200).json({
            id: file.id,
            file_name: file.fileName,
            url: file.fileUrl,
            upload_date: file.uploadDate
        });

    } catch (error) {
        logger.error("Error retrieving file from database", error);
        return res.status(503).json({ message: "Service temporarily unavailable" });
    }
};

// Delete File API: DELETE /v1/file/:id
export const deleteFile = async (req, res) => {
    const fileId = req.params.id;
    const start = Date.now();
    client.increment('file.delete.count');

    if (!fileId) {
        logger.warn("Missing file ID in delete request");
        return res.status(400).json({ message: "File ID is required" });
    }

    try {
        const dbStart = Date.now();
        const file = await File.findByPk(fileId);
        client.timing('db.query.duration', Date.now() - dbStart);

        if (!file) {
            logger.warn(`File not found for deletion: ${fileId}`);
            return res.status(404).json({ message: "File not found" });
        }
        const s3Start = Date.now();
        try {
            await s3.deleteObject({
                Bucket: bucketName,
                Key: file.id
            }).promise();
            client.timing('s3.delete.duration', Date.now() - s3Start);
        } catch (s3Error) {
            logger.error("Error deleting from S3", s3Error);
            return res.status(503).json({ message: "S3 service unavailable" });
        }

        try {
            const dbDeleteStart = Date.now();
            await file.destroy();
            client.timing('db.delete.duration', Date.now() - dbDeleteStart);
        } catch (dbError) {
            logger.error("Error deleting from DB", dbError);
            return res.status(503).json({ message: "Database service unavailable" });
        }
        client.timing('file.delete.duration', Date.now() - start);
        logger.info(`File deleted successfully: ${fileId}`);
        return res.status(204).send();

    } catch (error) {
        logger.error("Unexpected error during file deletion", error);
        return res.status(503).json({ message: "Service temporarily unavailable" });
    }
};
