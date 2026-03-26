import { db } from "../config/db.js";

export const totalPagar = parseFloat;

export const getDetalles = async (req, res) => {
  const consulta = "SELECT * FROM detalle_de_pedido";
  const [resultado] = await db.execute(consulta);

  return res.status(200).json(resultado);
};

export const getIdDetalles = async (req, res) => {
  const id = parseInt(req.params.id);

  const consulta = "SELECT * FROM detalle_de_pedido WHERE id=?";
  const [resultado] = await db.query(consulta, [id]);

  return res.status(200).json(resultado);
};

export const postDetalles = async (req, res) => {
  try {
    const { pedido_id, producto_id, cantidad, precioUnitario } = req.body;

    const consulta =
      "INSERT INTO detalle_de_pedido (pedido_id, producto_id, cantidad, precio_unitario) SET (?,?,?,?)";
    totalPagar = precioUnitario * cantidad;

    const [resultado] = await db.execute(consulta, [
      pedido_id,
      producto_id,
      cantidad,
      precioUnitario,
    ]);

    return res.status(201).json({
      msg: "Detalles del pedido agregados a la DB",
      id: resultado.insertId,
      pedido_id,
      producto_id,
      cantidad,
      precioUnitario,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Error al registrar los detalles del pedido" });
  }
};
