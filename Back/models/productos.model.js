const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize");

const Producto = sequelize.define("productos", {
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
  img: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  precio: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: false,
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: false,
  },
  disponible: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  tipo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }

});


// Producto.sync({ alter: true });

module.exports = Producto;
