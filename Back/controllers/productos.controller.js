const { response, request } = require("express");
const ProductoModel = require("../models/productos.model");

class ProductoController {
  /**
   * @param {request} req
   * @param {response} res
   */
  static async traerTodos(req, res) {
    const { page = 0, size = 10 } = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1}
    }
    const {count, rows} = await ProductoModel.findAndCountAll(options);
    res.send({
      status:'success',
      total:count,
      categories:rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
  }

  static async traerTodosAsc(req, res) {
    const {page = 0,size = 10} = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1},
      order: [['nombre', 'ASC']]
    }
    const {count, rows} = await ProductoModel.findAndCountAll(options);
    res.send({
      status:'success',
      total:count,
      categories:rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
  }
  static async traerTodosDesc(req, res) {
    const {page = 0,size = 10} = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1},
      order: [['nombre', 'DESC']]
    }
    const {count, rows} = await ProductoModel.findAndCountAll(options);
    res.send({
      status:'success',
      total:count,
      categories:rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
  }
  
  static async traerTodosDesc(req, res) {
    const {page = 0,size = 10} = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1},
      order: [['nombre', 'DESC']]
    }
    const { count, rows } = await ProductoModel.findAndCountAll(options);
    res.send({
      status: 'success',
      total: count,
      categories: rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
  }

  static async traerTodosPrecioAsc(req, res) {
    const {page = 0,size = 10} = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1},
      order: [['precio', 'ASC']]
    }
    const { count, rows } = await ProductoModel.findAndCountAll(options);
    res.send({
      status: 'success',
      total: count,
      categories: rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
  }
  static async traerTodosPrecioDesc(req, res) {
    const {page = 0,size = 10} = req.query;
    let options = {
      limit : +size,
      offset : (+page) * (+size),
      where: {disponible: 1},
      order: [['precio', 'DESC']]
    }
    const { count, rows } = await ProductoModel.findAndCountAll(options);
    res.send({
      status: 'success',
      total: count,
      categories: rows
    })
    //const productos = await ProductoModel.findAll({offset: 0, limit : 2});
    //res.send(productos);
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

  // /**
  //  * @param {request} req
  //  * @param {response} res
  //  */


  // static async crear(req, res) {

  //   const { nombre, img, precio, cantidad } = req.body;

  //   const resultado = await ProductoModel.create({
  //     nombre,
  //     img,
  //     precio,
  //     cantidad,
  //   });

  //   res.send(resultado);
  // }
  /**
   * @param {request} req
   * @param {response} res
   */
  static async modificar(req, res) {
    const id = req.params.id;
    const { nombre, img, precio, cantidad,disponible } = req.body;
    const resultado = await ProductoModel.update(
      { nombre: nombre, img: img, precio: precio, cantidad: cantidad,disponible:disponible },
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

  /**
   * @param {request} req
   * @param {response} res
   */
  static async desactivar(req, res) {
    const { id } = req.params;
    try {
      await ProductoModel.update({ disponible: false }, { where: { id } });
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Error al desactivar producto:', err);
      res.status(500).send('Error interno');
    }
  }

  static async activar(req, res) {
    const { id } = req.params;
    try {
      await ProductoModel.update({ disponible: true }, { where: { id } });
      res.redirect('/admin/dashboard');
    } catch (err) {
      console.error('Error al activar producto:', err);
      res.status(500).send('Error interno');
    }
  }

  /**
  * @param {request} req
  * @param {response} res
  */
  static async crear(req, res) {
    try {
      const { nombre, precio, tipo, cantidad } = req.body;
      const img = "images/" + req.file.filename;


      const nuevo = await ProductoModel.create({
        nombre,
        precio,
        tipo: tipo === "1", // booleano
        cantidad: parseInt(cantidad),
        img,
      });

      res.redirect("/admin/dashboard");
    } catch (error) {
      console.error("Error al crear producto:", error);
      res.status(500).send("Error interno al crear el producto");
    }
  }


  static async renderEditar(req, res) {
    const { id } = req.params;
    try {
      const producto = await ProductoModel.findByPk(id);
      if (!producto) return res.status(404).send("Producto no encontrado");
      res.render("editar", { producto });
    } catch (err) {
      console.error("Error al cargar el formulario de edición:", err);
      res.status(500).send("Error interno");
    }
  }

}

module.exports = ProductoController;
