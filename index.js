import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";

const mongoURI = "mongodb+srv://chathuka:Chathuka%409911@cluster0.tqvbcgd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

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

app.use(express.json());

// JWT Middleware (applied globally, like in your original code)
app.use((req, res, next) => {
    const authorizationHeader = req.header("Authorization");

    if (authorizationHeader != null) {
        const token = authorizationHeader.replace("Bearer ", "");

        console.log("Token:", token);

        jwt.verify(token, "secretKey96$2025", (error, content) => {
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
app.use("/products", productRouter);
app.use("/users", userRouter);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
