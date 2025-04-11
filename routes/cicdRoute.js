import express from "express";
import { getCICDCheck } from "../controllers/cicdControllers.js";
import logger from "../logger/logger.js";
import client from "../logger/metrics.js";

const cicdrouter = express();

cicdrouter.get("/cicd", getCICDCheck);

cicdrouter.all("/cicd", (req, res) => {
    logger.warn(`Method ${req.method} not allowed on /cicd`);
    client.increment(`cicd.method_not_allowed.${req.method.toLowerCase()}`);
    res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).send()
});

export default cicdrouter;
