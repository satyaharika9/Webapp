import app from './app.js';
import { connectDb, sequelize } from "./postgresql/postgre.js";
import dotenv from "dotenv";

dotenv.config();

const apport = process.env.APPORT;

(async () =>{

try {
    await connectDb();
    

    console.log("Checking existing tables...");
    const tables = await sequelize.getQueryInterface().showAllTables();

    const requiredTables = ['HealthChecks', 'File']; 

    const missingTables = requiredTables.filter(table => !tables.includes(table));

    if (missingTables.length > 0) {
        console.log(`Missing tables detected: ${missingTables.join(", ")}`);
        await sequelize.sync({ alter: true });  
        console.log("Tables have been synchronized.");
    } else {
        console.log("All required tables exist, skipping sync.");
    }

    app.listen(apport, () => {
        console.log("Server started on port", apport);
    });
  
} catch (error) {
    console.log ("application start error",error)
}
})();


 