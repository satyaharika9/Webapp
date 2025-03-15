import app from './app.js';
import { connectDb, sequelize } from "./postgresql/postgre.js";
import dotenv from "dotenv";


dotenv.config();

const apport = process.env.APPORT;

(async () =>{

try {
    await connectDb();

    const tables = await sequelize.getQueryInterface().showAllTables();
    if (!tables.includes('HealthChecks')) { 
        console.log("HealthCheck table missing, creating...");
        await sequelize.sync(); 
    } else {
        console.log("HealthCheck table exists, skipping sync.");
    }

    app.listen(apport, () => {
        console.log("Server started on port", apport);
    });
  
} catch (error) {
    console.log ("application start error",error)
}
})();


 