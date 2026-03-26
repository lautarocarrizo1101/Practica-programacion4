import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productosRouter from "./router/productos.js";
import clientesRouter from "./router/clientes.js";
import pedidosRouter from "./router/pedidos.js";
import detallesRouter from "./router/detalles_pedido.js";

const app = express();
const PORT = 3000;

await connectDB().then(() => console.log("DB Conectada"));

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  return res.send("Hola Mundo!");
});

app.use("/productos", productosRouter);
app.use("/clientes", clientesRouter);
app.use("/pedidos", pedidosRouter);
app.use("/detalles-pedido", detallesRouter);

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
