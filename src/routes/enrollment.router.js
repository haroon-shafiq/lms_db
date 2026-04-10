import { Router } from "express";
import { createEnrollment, deleteEnrollment, getEnrollments } from "../controllers/enrollments.controller.js";
const router = Router();

router.post("/",createEnrollment);
router.get("/",getEnrollments);
router.delete("/",deleteEnrollment);

export default router;

