const { response, request } = require("express");
const ProductoModel = require("../models/productos.model");

class ProductoController {
  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerTodos(req, res) {
    const productos = await ProductoModel.findAll();
    res.send(productos);
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerPorId(req, res) {
    const { id } = req.params;
    const resultado = await ProductoModel.findByPk(id);
    res.send(resultado);
  }

  /**
   * @param {request} req
   * @param {response} res
   */

  
  static async crear(req, res) {

    const { nombre, img, precio, cantidad } = req.body;

    const resultado = await ProductoModel.create({
      nombre,
      img,
      precio,
      cantidad,
    });

    res.send(resultado);
  }
  /**
   * @param {request} req
   * @param {response} res
   */
  static async modificar(req, res) {
    const id = req.params.id;
    const {nombre,img,precio,cantidad} = req.body;
    const resultado = await ProductoModel.update(
      { nombre: nombre,img: img,precio: precio,cantidad: cantidad },
      { where: { id: id } }
    );
    res.send(resultado);
  }

  /**
   * Trae el id por params
   * /:id
   * @param {request} req
   * @param {response} res
   */
  static async eliminar(req, res) {
    // const { id } = req.params;
    const id = req.params.id;
    const resultado = await ProductoModel.destroy({
      where: { id: id },
    });
    res.send(resultado);
  }
}

module.exports = ProductoController;
