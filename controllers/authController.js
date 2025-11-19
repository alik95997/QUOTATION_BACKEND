import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import generateToken from "../helpers/helpers.js"


export const registerAdmin = async (req, res) => {
    try {
        const { name, email, companyName, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Account already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            companyName,
            password: hashedPassword,
            role: "admin",
        });
        const token = generateToken(user);
        res.cookie("token", token);
        return res.status(201).json({
            message: "Admin registered successfully",
            user,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


export const addUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        console.log(req.user.id)
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user",
            createdBy: req.user.id
        });


        return res.status(201).json({
            message: "User created successfully",
            user,
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


export const loginUser = async (req, res) => {
    try {
        console.log(req.body)
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(404).json({
                message: "Password is invalid"
            })
        }
        const token = generateToken(user)
        res.cookie("token", token);
        return res.status(200).json({
            message: "Login successfull",
            data: user,
            token,

        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
