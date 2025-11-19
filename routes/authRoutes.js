import express from "express"
import { registerAdmin, addUser, loginUser } from "../controllers/authController.js"
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/register-admin", registerAdmin)
router.post("/add-user", protect, authorizeRoles("admin"), addUser)
router.post("/login-user", loginUser)
export default router