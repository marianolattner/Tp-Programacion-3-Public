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
      let { nombre, password } = req.body;
      const salt = bcrypt.genSaltSync(10);
      const hasheo = bcrypt.hashSync(password.toString(), salt);
      password = hasheo;
      const resultado = await UsuarioModel.create({ nombre, password });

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

  /**
   * Maneja el login de admins
   * @param {request} req 
   * @param {response} res 
   * @returns 
   */
  static async login(req, res) {
    try {
      const { nombre, password } = req.body;

      if (!nombre || !password) {
        return res.status(400).send({ error: "Usuario y contraseña son requeridos" });
      }

      const usuario = await UsuarioModel.findOne({ where: { nombre } });

      if (!usuario) {
        return res.status(401).send({ error: "Credenciales inválidas" });
      }

      // Comparar la contraseña proporcionada con el hash almacenado
      const passwordMatch = await bcrypt.compare(password, usuario.password);

      if (!passwordMatch) {
        return res.status(401).send({ error: "Credenciales inválidas" });
      }

      res.send({
        message: "Login exitoso",
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre
        }
      });

    } catch (error) {
      console.error(error);
      res.status(500).send({ error: "Error en el servidor" });
      console.error("ERROR EN LOGIN", error);

    }
  }
}


module.exports = UsuarioController;
