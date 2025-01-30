import express from "express";
import { getCheck } from "../controllers/healthcheckController.js";

const router = express();

router.get("/healthz", getCheck);

router.all("/healthz", (req, res) => {
    res.status(405).set({
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
    }).send()
})

export default router;