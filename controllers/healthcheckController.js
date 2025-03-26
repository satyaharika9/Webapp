import { sequelize } from "../postgresql/postgre.js";
import { HealthCheck } from "../models/database.js";
import logger from "../logger/logger.cjs";

export const getCheck = async (req, res) => {
    try {
        if (Object.keys(req.query).length > 0 || req._body || Object.keys(req.body).length > 0 || req.get('Content-Length') !== undefined) {
            logger.error("The request body is not allowed");
            return res.status(400).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send()
           
        }

        const tables = await sequelize.getQueryInterface().showAllTables();
        
        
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