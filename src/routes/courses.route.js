import { Router } from "express";
import { createCourse, getCourses, updateCourse, deleteCourse } from "../controllers/courses.controller.js";
const router = Router();

router.post("/",createCourse);
router.get("/",getCourses);
router.patch("/:id",updateCourse);
router.delete("/:id",deleteCourse);

export default router;