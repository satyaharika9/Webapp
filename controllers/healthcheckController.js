import { sequelize } from "../postgresql/postgre.js";
import { HealthCheck } from "../models/database.js";

export const getCheck = async (req, res) => {
    try {
        if (Object.keys(req.query).length > 0 || req._body || Object.keys(req.body).length > 0 || req.get('Content-Length') !== undefined) {

            return res.status(400).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send()
           
        }

        const tables = await sequelize.getQueryInterface().showAllTables();
        
        
        const tableExists = tables.includes('HealthChecks');  

        if (!tableExists) {
            console.error("HealthCheck table is missing");
            return res.status(503).set({
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
            }).send();
        }

        // Inserting a health check record
        const newRecord = await HealthCheck.create();

        //console.log('Inserted record datetime:', newRecord);


        return res.status(200).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send()
        

    } catch (error) {
        console.error("Error during health check:", error.message);
        res.status(503).set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
        }).send()
    }
}