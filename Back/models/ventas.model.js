const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Venta = sequelize.define("ventas", {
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
  fecha: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  precioTotal: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

// Venta.sync({ force: true });

module.exports = Venta;
