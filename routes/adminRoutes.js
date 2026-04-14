import express from "express"
import { getUser,addUser } from "../controllers/adminController.js"
import { authorizeRoles, protect } from "../middlewares/authMiddleware.js"


const router = express.Router()

router.get("/users", protect, authorizeRoles("admin"), getUser)
router.post("/add-user", protect, authorizeRoles("admin"), addUser)

export default router