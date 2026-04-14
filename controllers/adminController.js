import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const getUser = async (req, res) => {
  try {
    console.log(req.user.id);
    const user = await User.find({ createdBy: req.user.id });
    return res.status(201).json({
      message: "User fetched Successfully",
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

    console.log(req.user.id);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
      createdBy: req.user.id,
    });

    return res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
