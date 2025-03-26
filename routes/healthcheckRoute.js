import express from "express";
import { getCheck } from "../controllers/healthcheckController.js";
import logger from "../logger/logger.cjs"; 

const router = express();

router.get("/healthz", getCheck);


router.all("/healthz", (req, res) => {
    logger.warn(`Method ${req.method} not allowed on /healthz`);
    res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).send()
})

export default router;