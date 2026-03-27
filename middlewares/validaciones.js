import { validationResult, body, param } from "express-validator";

export const validarErrores = async (req, res, next) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }
  next();
};

export const validarId = [
  param("id").isInt().withMessage("El ID debe ser un numero entero"),
];
