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
    defaultValue: DataTypes.NOW,
  },
});

// export const CiCd = sequelize.define("CiCd", {
//   checkid: {
//     type: DataTypes.INTEGER,
//     primaryKey: true,
//     allowNull: false,
//     autoIncrement: true,
//   },
//   datetime: {
//     type: DataTypes.DATE,
//     allowNull: false,
//     defaultValue: DataTypes.NOW,
//   },
// });

export const File = sequelize.define("File", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,  
    primaryKey: true,
  },
  fileName: {
      type: DataTypes.STRING,
      allowNull: false,
  },
  fileUrl: {
      type: DataTypes.STRING,
      allowNull: false,
  },
  fileSize: {
      type: DataTypes.INTEGER,
      allowNull: false,
  },
  uploadDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
  },
}, {
  timestamps: true,
});