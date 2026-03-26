import { db } from "../config/db.js";

export const getPedidos = async (req, res) => {
  const consulta = "SELECT * FROM pedidos";
  const [resultado] = await db.execute(consulta);

  return res.status(200).json(resultado);
};

export const getPedidosId = async (req, res) => {
  const id = Number(req.params.id);

  const consulta = "SELECT * FROM pedidos WHERE id=?";
  const [resultado] = await db.query(consulta, [id]);

  return res.status(200).json(resultado[0]);
};

export const postPedidos = async (req, res) => {
  try {
    const { cliente_id, fecha = new Date(), estado, detalles } = req.body;

    const consultaExistenciaClient = "SELECT * FROM clientes WHERE id=?";
    const [resultExistenciaClient] = await db.query(consultaExistenciaClient, [
      cliente_id,
    ]);
    if (resultExistenciaClient < 1) {
      return res.status(404).send("El cliente no existe");
    }

    /*const consultaExistenciaMed = "SELECT * FROM medicos WHERE id=?";
        const [resultExistenciaMed] = await db.query(consultaExistenciaMed, [
          id_medico,
        ]);
        if (resultExistenciaMed < 1) {
          return res.status(404).send("El medico no existe");
        } */

    let total = 0;

    for (const item of detalles) {
      const { producto_id, cantidad, precioUnitario } = item;
      const consultaExistenciaProd = "SELECT * FROM productos WHERE id=?";
      const [resultExistenciaProd] = await db.query(consultaExistenciaProd, [
        producto_id,
      ]);
      if (resultExistenciaProd < 1) {
        return res.status(404).send("El producto no existe");
      }
      total += cantidad * precioUnitario;
    }

    const consultaPedido =
      "INSERT INTO pedidos (cliente_id, fecha, estado, total) VALUE(?,?,?,?)";
    const [resultadoPedido] = await db.execute(consultaPedido, [
      cliente_id,
      fecha,
      estado,
      total,
    ]);

    const pedido_id = resultadoPedido.insertId;

    for (const item of detalles) {
      const { producto_id, cantidad, precioUnitario } = item;
      const consultaDetalles =
        "INSERT INTO detalle_de_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUE(?,?,?,?)";
      const [resultadoDetalles] = await db.execute(consultaDetalles, [
        pedido_id,
        producto_id,
        cantidad,
        precioUnitario,
      ]);
    }

    return res
      .status(201)
      .json({ msg: "Pedido registrado en la DB", Id_Pedido: pedido_id });
  } catch (error) {
    return res.status(500).json({ error: "Error al registrar el pedido" });
  }
};

export const patchPedidos = async (req, res) => {
  const id = parseInt(req.params.id);

  const consultExistenciaPedido = "SELECT * FROM pedidos WHERE id=?";
  const [resultExistenciaPedido] = await db.query(consultExistenciaPedido, [
    id,
  ]);
  if (resultExistenciaPedido < 1) {
    return res.status(404).send("El pedido no existe");
  }

  const { estado } = req.body;

  const consulta = "UPDATE pedidos SET estado=? WHERE id=?";
  const [resultado] = await db.query(consulta, [id, estado]);

  return res
    .status(200)
    .json({ msg: "El pedido a sido actualizado", id, estado });
};

export const deletePedidos = async (req, res) => {
  const id = Number(req.params.id);

  const consultaExistenciaPedido = "SELECT * FROM pedidos WHERE id=?";
  const [resultExistenciaPedido] = await db.query(consultaExistenciaPedido, [
    id,
  ]);
  if (resultExistenciaPedido < 1) {
    return res.status(404).send("El pedido no existe");
  }

  const consulta = "DELETE FROM pedidos WHERE id=?";
  const [resultado] = await db.query(consulta, [id]);

  return res.status(204).send("El pedido a sido eliminado correctamente");
};
