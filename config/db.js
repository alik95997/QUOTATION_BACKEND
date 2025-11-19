import mongoose from "mongoose";
const URI = process.env.MONGO_URI || "mongodb+srv://g14149662_db_user:admin@cluster0.noxwbxf.mongodb.net/?appName=Cluster0"
export const dbConnection = async () => {
    try {
        await mongoose.connect(URI)
        console.log(`Mongodb is connected`)
    } catch (error) {
        console.log("Mongodb Error", error.message)
    }
}