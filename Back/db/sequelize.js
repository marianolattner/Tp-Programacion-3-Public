const { Sequelize } = require("sequelize");

console.log("Entra a sequelize y lo levanta");

const sequelize = new Sequelize(
  "autos_2025_c1",
  process.env.SQL_USER,
  process.env.SQL_PASSWORD,
  {
    dialect: "mysql",
    host: process.env.SQL_HOST,
    port: process.env.SQL_PORT,
  }
);
module.exports = sequelize;
