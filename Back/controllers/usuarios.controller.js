const { response, request } = require("express");
const bcrypt = require("bcrypt");
const UsuarioModel = require("../models/usuarios.model");

 
class UsuarioController {
  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerTodos(req, res) {
    const usuarios = await UsuarioModel.findAll();
    res.send(usuarios);
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerPorId(req, res) {
    const { id } = req.params;
    const resultado = await UsuarioModel.findByPk(id);
    res.send(resultado);
  }

  /**
   * @param {request} req
   * @param {response} res
   */
  static async crear(req, res) {
    try {
      let {nombre,password} = req.body;
      const salt = bcrypt.genSaltSync(10);
      const hasheo = bcrypt.hashSync(password.toString(), salt);
      password = hasheo;
      const resultado = await UsuarioModel.create({ nombre,password });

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
    const resultado = await UsuarioModel.update(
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
    const resultado = await UsuarioModel.destroy({
      where: { id: id },
    });
    res.send(resultado);
  }
}

module.exports = UsuarioController;
