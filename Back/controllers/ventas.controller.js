const { response, request } = require("express");
const VentaModel = require("../models/ventas.model");

class VentaController {
  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerTodos(req, res) {
    const ventas = await VentaModel.findAll();
    res.send(ventas);
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerPorId(req, res) {
    const { id } = req.params;
    const resultado = await VentaModel.findByPk(id);
    res.send(resultado);
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async crear(req, res) {
    try {
      const {nombre,fecha,precioTotal} = req.body;
      const resultado = await VentaModel.create({ nombre,fecha,precioTotal });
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
    const resultado = await VentaModel.update(
      { marca: marca },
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
    const resultado = await VentaModel.destroy({
      where: { id: id },
    });
    res.send(resultado);
  }
}

module.exports = VentaController;
