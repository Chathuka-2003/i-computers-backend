import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const mongoURI = process.env.MONGO_URL;

// Connect to MongoDB with error handling
mongoose.connect(mongoURI)
    .then(() => {
        console.log("Connected to MongoDB Cluster");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    });

const app = express();
const PORT = 3000;

app.use(cors())

app.use(express.json());

// JWT Middleware (applied globally, like in your original code)
app.use((req, res, next) => {
    const authorizationHeader = req.header("Authorization");

    if (authorizationHeader != null) {
        const token = authorizationHeader.replace("Bearer ", "");

        console.log("Token:", token);

        jwt.verify(token, process.env.JWT_SECRET, (error, content) => {
            if (error || content == null) {
                console.log("Invalid token");
                return res.status(401).json({
                    message: "Invalid token"
                });
            } else {
                console.log("Decoded content:", content);
                req.user = content;
                next();
            }
        });

    } else {
        next(); // No token provided, continue
    }
});

// Routes
app.use("/api/products", productRouter);
app.use("/api/users", userRouter);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
