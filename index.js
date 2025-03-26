import app from './app.js';
import { connectDb, sequelize } from "./postgresql/postgre.js";
import dotenv from "dotenv";
import logger from './logger/logger.cjs';

dotenv.config();

const apport = process.env.APPORT;

(async () => {
  try {
    await connectDb();
    logger.info("Connected to the database.");

    logger.info("Checking existing tables...");
    const tables = await sequelize.getQueryInterface().showAllTables();

    const requiredTables = ['HealthChecks', 'File'];
    const missingTables = requiredTables.filter(table => !tables.includes(table));

    if (missingTables.length > 0) {
      logger.warn(`Missing tables detected: ${missingTables.join(", ")}`);
      await sequelize.sync({ alter: true });
      logger.info("Tables have been synchronized.");
    } else {
      logger.info("All required tables exist, skipping sync.");
    }

    app.listen(apport, () => {
      logger.info(`Server started on port ${apport}`);
    });

  } catch (error) {
    logger.error("Application start error", error);
  }
})();
