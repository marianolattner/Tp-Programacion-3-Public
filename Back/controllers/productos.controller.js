const { response, request } = require("express");
const ProductoModel = require("../models/productos.model");

class ProductoController {
  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerTodos(req, res) {
    const prods = await ProductoModel.findAll();
    res.send(prods);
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

    try {
      const marca = req.body.marca;
      const resultado = await ProductoModel.create({ marca: marca });
      res.send(resultado);
    } catch (error) {
      console.log(error);
      res.status(400);
      res.send({ error: "Hubo un error" });
    }
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async modificar(req, res) {
    const id = req.params.id;
    const marca = req.body.marca;
    const resultado = await ProductoModel.update(
      { marca: marca },
      { where: { id: id } }
    );
    res.send(resultado);
  }

  /**

   * @param {request} req
   * @param {response} res
   */
  static async eliminar(req, res) {
    const id = req.params.id;
    const resultado = await ProductoModel.destroy({
      where: { id: id },
    });
    res.send(resultado);
  }
}

module.exports = ProductoController;
