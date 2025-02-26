import { Sequelize } from 'sequelize';
import dotenv from "dotenv";


dotenv.config();

const database = process.env.DATABASE;
const username = process.env.USERNAME;
const password = process.env.PASSWORD;
const host = process.env.HOST;
const port = process.env.PORT;

export const sequelize = new Sequelize(database, username, password, {
    host: host,
    port: port,
    dialect: 'postgres',
    timezone: 'Etc/UTC', // Force UTC timezone
    dialectOptions: {
        UTC: true,
        dateStrings: true,
        
    }
});

export const connectDb = async () => {  // Number of tries before having to restart 
    try {
        await sequelize.authenticate();
       
        console.log('Connection has been established successfully.');
        
    } catch (error) {
        console.log('Retrying the connection');

       
    }
};
