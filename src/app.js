import express from "express";
import cors from "cors";
import router from "./routes/index.js";
// import prisma from "./config/prisma.js";
// import { config } from "dotenv";
// config();
const app = express();
app.use(cors());
app.use(express.json());

// app.get("/", async (req, res) => {
//     const students = await prisma.student.findMany();
//     res.json(students);
// })
app.use("/api", router);

// app.use("/api/st")
export default app;
