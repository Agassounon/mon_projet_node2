import express from "express";
import * as authController from "../controllers/authController.js";
//import express from "express";
import prisma from "../../prisma.config.js"; // ← IMPORT OBLIGATOIRE

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh", authController.refresh);
router.post("/logout", authController.logout);

export default router;