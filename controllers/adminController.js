import express from "express"
import User from "../models/User.js"

export const getUser = async (req, res) => {
    try {
        console.log(req.user.id)
        const user = await User.find({ createdBy: req.user.id })
        return res.status(201).json({
            message: "User fetched Successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({ message: error.message });

    }
}