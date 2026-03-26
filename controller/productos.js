import { db } from "../config/db.js";

export const getProductos = async (req, res) => {
  const consulta = "SELECT * FROM productos";
  const [resultado] = await db.execute(consulta);

  return res.status(200).json(resultado);
};

export const postProductos = async (req, res) => {
  try {
    const {
      nombre,
      descripcion,
      precio,
      stock,
      activo,
      created_at = new Date(),
    } = req.body;
    const consulta =
      "INSERT INTO productos (nombre, descripcion, precio, stock, activo, created_at) VALUE (?,?,?,?,?,?)";
    const [resultado] = await db.execute(consulta, [
      nombre,
      descripcion,
      precio,
      stock,
      activo,
      created_at,
    ]);
    return res
      .status(201)
      .json({
        msg: "Producto agregado a la DB",
        id: resultado.insertId,
        nombre,
        descripcion,
        precio,
        stock,
        activo,
        created_at,
      });
  } catch (error) {
    return res.status(500).json({ error: "Error al registrar el producto" });
  }
};

export const putProductos = async (req, res) => {
  const id = parseInt(req.params.id);

  const { nombre, descripcion, precio, stock, activo } = req.body;
  const consulta =
    "UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=?, activo=? WHERE id=?";
  const [resultado] = await db.query(consulta, [
    nombre,
    descripcion,
    precio,
    stock,
    activo,
    id,
  ]);
  return res
    .status(200)
    .json({
      msg: "Producto actualizado",
      id,
      nombre,
      descripcion,
      precio,
      stock,
      activo,
    });
};

export const deleteProductos = async (req, res) => {
  const id = Number(req.params.id);

  const consulta = "DELETE FROM productos WHERE id=?";
  const [resultado] = await db.query(consulta, [id]);

  return res.status(200).send("Producto borrado correctamente");
};
