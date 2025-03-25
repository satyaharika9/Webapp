import { File } from "../models/database.js";
import { v4 as uuidv4 } from "uuid";
import AWS from "aws-sdk";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();
// AWS.config.update({
//     accessKeyId: process.env.AWS_KEY,
//     secretAccessKey: process.env.AWS_SECRET_KEY,
//     region: process.env.AWS_REGION
// });
// Configure AWS S3
const s3 = new AWS.S3({
    region: process.env.AWS_REGION
});

const bucketName = process.env.AWS_BUCKET_NAME;

// Set up multer storage for in-memory uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Upload File API: `/v1/files`
export const uploadFile = async (req, res) => {
    console.log("Received file:", req.file);
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const file_id = uuidv4();

        // Upload to S3
        const params = {
            Bucket: bucketName,
            Key: file_id,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        };

        let s3Response;
        try {
            s3Response = await s3.upload(params).promise();
        } catch (s3Error) {
            console.error("AWS S3 upload error:", s3Error);
            return res.status(503).json({ message: "S3 service unavailable, please try again later." });
        }

        // Save metadata in the database
        try {
            const newFile = await File.create({
                id: file_id,
                fileName: req.file.originalname,
                fileUrl: s3Response.Location,
                fileSize: req.file.size,
                uploadDate: new Date()
            });

            return res.status(201).json({
                id: newFile.id,
                file_name: newFile.fileName,
                url: newFile.fileUrl,
                upload_date: newFile.uploadDate
            });
        } catch (dbError) {
            console.error("Database error:", dbError);
            return res.status(422).json({ message: "Database error while saving file metadata." });
        }

    } catch (error) {
        console.error("Unexpected error during file upload:", error);
        return res.status(520).json({ message: "Unknown error occurred." });
    }
};

// Get File Metadata API: `/v1/file/:id`
export const getFile = async (req, res) => {
    try {
        const file = await File.findByPk(req.params.id);

        if (!file) {
            return res.status(404).json({ message: "File not found." });
        }

        return res.status(200).json({
            id: file.id,
            file_name: file.fileName,
            url: file.fileUrl,
            upload_date: file.uploadDate
        });

    } catch (error) {
        console.error("Database error fetching file:", error);
        return res.status(422).json({ message: "Error retrieving file from database." });
    }
};

// Delete File API: `/v1/file/:id`
export const deleteFile = async (req, res) => {
    try {
        const file = await File.findByPk(req.params.id);

        if (!file) {
            return res.status(404).json({ message: "File not found." });
        }

        // Delete from S3
        const params = {
            Bucket: bucketName,
            Key: file.id
        };

        try {
            await s3.deleteObject(params).promise();
        } catch (s3Error) {
            console.error("S3 delete error:", s3Error);
            return res.status(503).json({ message: "S3 service unavailable, please try again later." });
        }

        // Delete from database
        try {
            await file.destroy();
        } catch (dbError) {
            console.error("Database delete error:", dbError);
            return res.status(422).json({ message: "Error deleting file from database." });
        }

        return res.status(204).send();

    } catch (error) {
        console.error("Unexpected error deleting file:", error);
        return res.status(520).json({ message: "Unknown error occurred." });
    }
};
