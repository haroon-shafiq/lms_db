import { Router } from "express";
import studentRouter from "./student.route.js";
import teacherRouter from "./teacher.route.js";
import classRouter from "./class.route.js";
const router = Router();

router.use("/students", studentRouter);
router.use("/teachers", teacherRouter);
router.use('/classes', classRouter)

export default router;