import express from "express";
import { getCheck } from "../controllers/healthcheckController.js";
import logger from "../logger/logger.js"; 
import client from "../logger/metrics.js";

const router = express();

router.get("/healthz", getCheck);


router.all("/healthz", (req, res) => {
    logger.warn(`Method ${req.method} not allowed on /healthz`);
    client.increment(`healthcheck.method_not_allowed.${req.method.toLowerCase()}`);
    res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).send()
})

export default router;