require('dotenv').config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "liga-de-campeones",
  process.env.SQL_USER,
  process.env.SQL_PASSWORD,
  {
    dialect: "mysql",
    host: process.env.SQL_HOST,
    port: process.env.SQL_PORT,
    dialectOptions: {
      ssl: {
        rejectUnauthorized: false
      }
    }
  }
);

module.exports = sequelize;
