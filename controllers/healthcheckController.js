import { sequelize } from "../postgresql/postgre.js";
import { HealthCheck } from "../models/database.js";
import logger from "../logger/logger.cjs";
import client from "../logger/metrics.js";

export const getCheck = async (req, res) => {
    const start = Date.now(); // timer start
    client.increment('healthcheck.get.count');
    try {
        if (Object.keys(req.query).length > 0 || req._body || Object.keys(req.body).length > 0 || req.get('Content-Length') !== undefined) {
            logger.error("The request body is not allowed");
            return res.status(400).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send()
           
        }
        const dbStart = Date.now();
        const tables = await sequelize.getQueryInterface().showAllTables();
        client.timing('db.query.duration', Date.now() - dbStart);
        
        const tableExists = tables.includes('HealthChecks');  

        if (!tableExists) {
            logger.error("Error in health check, table missing");
            return res.status(503).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send();
        }

        // Inserting a health check record
        const newRecord = await HealthCheck.create();
        client.timing('healthcheck.get.duration', Date.now() - start);


        //console.log('Inserted record datetime:', newRecord);

        logger.info("Health check endpoint called");
        return res.status(200).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send()
        

    } catch (error) {
        logger.error("Error in health check", error.message);
        res.status(503).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send()
    }
}