import express from "express";
import {
  register,
  login,
  myProfile,
} from "../controllers/authController.js";
import { authorizeRoles, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect,myProfile);
export default router;