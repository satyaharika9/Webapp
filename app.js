import express from "express";

import router from "./routes/healthcheckRoute.js";
import filesRouter from "./routes/fileRoute.js"
import cicdrouter from "./routes/cicdRoute.js";
import logger from "./logger/logger.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration} ms`);
    });
    next();
});

app.use("/v2/file", filesRouter);
app.use("/", router);
app.use('/', cicdrouter);

export default app;  