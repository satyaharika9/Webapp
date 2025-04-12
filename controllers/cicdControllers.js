import { sequelize } from "../postgresql/postgre.js";
import { HealthCheck } from "../models/database.js";
import logger from "../logger/logger.js";
import client from "../logger/metrics.js";

export const getCICDCheck = async (req, res) => {
    const start = Date.now();
    client.increment('cicd.get.count');

    try {
        if (
            Object.keys(req.query).length > 0 ||
            req._body ||
            Object.keys(req.body).length > 0 ||
            req.get('Content-Length') !== undefined
        ) {
            logger.error("The request body is not allowed for /cicd");
            return res.status(400).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send();
        }

        const dbStart = Date.now();
        const tables = await sequelize.getQueryInterface().showAllTables();
        client.timing('cicd.db.query.duration', Date.now() - dbStart);

        const tableExists = tables.includes('HealthChecks'); 
        if (!tableExists) {
            logger.error("Error in /cicd, HealthCheck table missing");
            return res.status(503).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send();
        }

        await HealthCheck.create();  
        client.timing('cicd.get.duration', Date.now() - start);
        logger.info("CI/CD check successful");

        return res.status(200).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send();
    } catch (error) {
        logger.error("Error in /cicd check", error.message);
        return res.status(503).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send();
    }
};
