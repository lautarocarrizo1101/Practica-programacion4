import { db } from "../config/db.js";

export const getClientes = async (req, res) => {
  const consulta = "SELECT * FROM clientes";
  const [resultado] = await db.execute(consulta);

  return res.status(200).json({ resultado });
};

export const postClientes = async (req, res) => {
  try {
    const { nombre, email, telefono, direccion } = req.body;
    const consulta =
      "INSERT INTO clientes (nombre, email, telefono, direccion) VALUE(?,?,?,?)";
    const [resultado] = await db.execute(consulta, [
      nombre,
      email,
      telefono,
      direccion,
    ]);

    return res
      .status(201)
      .json({
        msg: "Cliente agregado a la DB",
        id: resultado.insertId,
        nombre,
        email,
        telefono,
        direccion,
      });
  } catch (error) {
    return res.status(500).json({ error: "Error al registrar el cliente" });
  }
};
