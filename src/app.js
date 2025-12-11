import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import userRoutes from "./routes/UsersRoutes.js";
import { connectToSocket } from "./controllers/socketManager.js"; // <-- Your socket manager

dotenv.config();

// ---------------------- CONFIG ----------------------
const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;

// ---------------------- EXPRESS APP ----------------------
const app = express();
app.use(express.json());
app.use(cors());

// ---------------------- ROUTES ----------------------
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

app.use("/user", userRoutes);

// ---------------------- HTTP SERVER ----------------------
const server = http.createServer(app);

// ---------------------- SOCKET CONNECTION ----------------------
connectToSocket(server); // Uses your socketManager.js

// ---------------------- DATABASE + SERVER START ----------------------
server.listen(PORT, async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDB Connected Successfully!");
        console.log(`Server is running on port ${PORT}`);
    } catch (err) {
        console.error("MongoDB Connection Failed:", err.message);
    }
});
