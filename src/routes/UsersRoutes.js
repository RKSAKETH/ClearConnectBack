import bcrypt from "bcrypt";
import crypto from "crypto";   // <-- crypto import (built-in, no installation needed)
import { Router } from "express";
import userModel from "../models/UserModel.js";
import MeetingModel from "../models/MeetingModel.js";

const router = Router();

/* ----------------------------------------
   LOGIN
-----------------------------------------*/
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Please provide username & password" });
    }

    try {
        const user = await userModel.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Generate token
        const token = crypto.randomBytes(20).toString("hex");
        user.token = token;
        await user.save();

        return res.status(200).json({ token });
    } catch (e) {
        return res.status(500).json({ message: `Something went wrong: ${e.message}` });
    }
});

/* ----------------------------------------
   REGISTER
-----------------------------------------*/
router.post("/register", async (req, res) => {
    console.log("REGISTER HIT - BODY:", req.body);  // <-- ADD THIS
    const { name, username, password } = req.body;

    try {
        const existingUser = await userModel.findOne({ username });

        if (existingUser) {
            return res.status(302).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new userModel({
            name,
            username,
            password: hashedPassword,
        });

        await newUser.save();

        return res.status(201).json({ message: "User Registered" });
    } catch (e) {
        return res.status(500).json({ message: `Something went wrong: ${e.message}` });
    }
});

/* ----------------------------------------
   GET USER HISTORY
-----------------------------------------*/
router.get("/get_all_activity", async (req, res) => {
    const { token } = req.query;

    try {
        const user = await userModel.findOne({ token });
        if (!user) {
            return res.status(401).json({ message: "Invalid token" });
        }

        const meetings = await MeetingModel.find({ user_id: user.username });

        return res.status(200).json(meetings);
    } catch (e) {
        return res.status(500).json({ message: `Something went wrong: ${e.message}` });
    }
});

/* ----------------------------------------
   ADD TO HISTORY
-----------------------------------------*/
router.post("/add_to_activity", async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const user = await userModel.findOne({ token });

        if (!user) {
            return res.status(401).json({ message: "Invalid token" });
        }

        const newMeeting = new MeetingModel({
            user_id: user.username,
            meetingCode: meeting_code,
        });

        await newMeeting.save();

        return res.status(201).json({ message: "Added code to history" });
    } catch (e) {
        return res.status(500).json({ message: `Something went wrong: ${e.message}` });
    }
});

export default router;
