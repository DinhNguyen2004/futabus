import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import cors from "cors";
import userRouter from "./routes/user.route.js";

dotenv.config();
connectDB();
const PORT = process.env.PORT || 5001;
const app = express();

console.log("process.env.PORT", process.env.PORT);

// middlewares
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/users", userRouter);

app.listen(PORT, console.log("server dang chay port 5001"));
