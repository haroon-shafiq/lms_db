import { Router } from "express";
import studentRouter from "./student.route.js";
import teacherRouter from "./teacher.route.js";
import classRouter from "./class.route.js";
import enrollmentRouter from "./enrollment.router.js";
import courseRouter from "./courses.route.js";
import teachingRouter from "./Teaching.route.js";
const router = Router();

router.use("/students", studentRouter);
router.use("/teachers", teacherRouter);
router.use('/classes', classRouter)
router.use('/enrollments', enrollmentRouter)
router.use('/courses', courseRouter)
router.use('/teachings', teachingRouter)
export default router;