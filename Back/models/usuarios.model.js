const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Usuario = sequelize.define("usuarios", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

// Usuario.sync({ force: true });

module.exports = Usuario;

