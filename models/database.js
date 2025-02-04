import { DataTypes } from "sequelize";
import { sequelize } from "../postgresql/postgre.js";



    export const HealthCheck = sequelize.define("HealthCheck", {
        checkid: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true,
        },
        datetime: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
    });
    


