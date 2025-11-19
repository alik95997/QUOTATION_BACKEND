import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    companyName: {
        type: String
    },
    role: {
        type: String,
        enum: ["admin", "user"]
    },
    lastActive: Date,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    createdAt: {
        type: Date,
        default: Date.now
    }
})
const User = mongoose.model("user", userSchema)
export default User