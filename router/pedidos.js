import express from "express";

const router = express.Router();

router.post("/");
router.put("/:id");
router.get("/:id");
router.get("/");
router.patch("/:id/estado");
router.delete("/:id");
