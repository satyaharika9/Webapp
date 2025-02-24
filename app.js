import express from "express";

import router from "./routes/healthcheckRoute.js";



const app = express();

app.use(express.json());

app.use("/", router);

//change
export default app;  