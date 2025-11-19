import express from "express"
import { getUser } from "../controllers/adminController.js"
import { authorizeRoles, protect } from "../middlewares/authMiddleware.js"

const router = express.Router()

router.get("/users", protect, authorizeRoles("admin"), getUser)

export default router
