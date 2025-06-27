const ProductoModel = require("./productos.model");
const VentaModel = require("./ventas.model");

const sequelize = require("../db/sequelize");



const productosVendidos = sequelize.define(
  "productosVendidos",
  {},
  {
    createdAt: false,
    updatedAt: false,
  }
);

ProductoModel.belongsToMany(VentaModel, { through: productosVendidos });
VentaModel.belongsToMany(ProductoModel, { through: productosVendidos });


// ProductoModel.sync({ alter: true });
// VentaModel.sync({ alter: true });
// sequelize.sync({ force: true });

module.exports = { ProductoModel, VentaModel };

