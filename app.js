import express from "express";

import router from "./routes/healthcheckRoute.js";
import filesRouter from "./routes/fileRoute.js"


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/v1/files", filesRouter);
app.use("/", router);

export default app;  