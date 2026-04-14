import express from "express"
import { registerAdmin,  loginUser } from "../controllers/authController.js"

const router = express.Router()

router.post("/register-admin", registerAdmin)
router.post("/login-user", loginUser)
export default router