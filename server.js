import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/authRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"
import { dbConnection } from "./config/db.js"
import cors from "cors"
import cookieParser from "cookie-parser";

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000
dbConnection()
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// app.use(cors())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,

}));

app.get("/", (req, res) => {
    res.send("Hello")
})

app.use("/api/auth/", authRoutes)
app.use("/api/admin/", adminRoutes)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})